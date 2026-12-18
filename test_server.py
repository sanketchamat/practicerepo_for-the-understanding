import json
import tempfile
import threading
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from server import (
    EXPECTED_BOOK_COUNT,
    FolioHTTPServer,
    PROJECT_ROOT,
    database_connection,
    initialize_database,
)


class FolioServerTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.database_path = Path(self.temp_dir.name) / "test.sqlite3"
        initialize_database(self.database_path, PROJECT_ROOT)
        self.server = FolioHTTPServer(
            ("127.0.0.1", 0),
            db_path=self.database_path,
            web_root=PROJECT_ROOT,
        )
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.base_url = f"http://127.0.0.1:{self.server.server_port}"

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join(timeout=2)
        self.temp_dir.cleanup()

    def test_book_api_keeps_the_complete_catalog(self):
        with urlopen(f"{self.base_url}/api/books?limit={EXPECTED_BOOK_COUNT}") as response:
            payload = json.loads(response.read())
        self.assertEqual(payload["total"], EXPECTED_BOOK_COUNT)
        self.assertEqual(len(payload["books"]), EXPECTED_BOOK_COUNT)
        self.assertIn("The Garden of Small Beginnings", {
            book["title"] for book in payload["books"]
        })

    def test_homepage_is_served_by_the_backend(self):
        with urlopen(f"{self.base_url}/") as response:
            page = response.read().decode("utf-8")
        self.assertIn("Folio &amp; Fern", page)

    def test_contact_submission_is_validated_and_persisted(self):
        payload = {
            "name": "Reader One",
            "email": "reader@example.com",
            "subject": "Book recommendation",
            "message": "I would love a thoughtful mystery.",
        }
        request = Request(
            f"{self.base_url}/api/contact",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urlopen(request) as response:
            result = json.loads(response.read())
            self.assertEqual(response.status, 201)
        self.assertTrue(result["ok"])
        with database_connection(self.database_path) as connection:
            saved = connection.execute(
                "SELECT name, email, subject, message FROM contact_messages WHERE id = ?",
                (result["id"],),
            ).fetchone()
        self.assertEqual(saved, (
            "Reader One",
            "reader@example.com",
            "Book recommendation",
            "I would love a thoughtful mystery.",
        ))

        payload["email"] = "not-an-email"
        invalid_request = Request(
            f"{self.base_url}/api/contact",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with self.assertRaises(HTTPError) as error:
            urlopen(invalid_request)
        self.assertEqual(error.exception.code, 400)
        error.exception.close()
        with database_connection(self.database_path) as connection:
            count = connection.execute("SELECT COUNT(*) FROM contact_messages").fetchone()[0]
        self.assertEqual(count, 1)

    def test_database_file_is_not_served_as_a_static_asset(self):
        with self.assertRaises(HTTPError) as error:
            urlopen(f"{self.base_url}/data/folio_fern.sqlite3")
        self.assertEqual(error.exception.code, 404)
        error.exception.close()


if __name__ == "__main__":
    unittest.main()
