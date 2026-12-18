import json
import re
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit


PROJECT_ROOT = Path(__file__).resolve().parent
DATABASE_PATH = PROJECT_ROOT / "data" / "folio_fern.sqlite3"
EXPECTED_BOOK_COUNT = 1008
MAX_REQUEST_BYTES = 32_768
EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
BOOK_COLUMNS = (
    "id",
    "title",
    "author",
    "category",
    "price",
    "tag",
    "image",
    "cover_id",
    "description",
    "pages",
    "year",
)


@contextmanager
def database_connection(database_path):
    connection = sqlite3.connect(database_path)
    try:
        with connection:
            yield connection
    finally:
        connection.close()


def load_books(project_root=PROJECT_ROOT):
    catalog_source = (project_root / "book-catalog.js").read_text(encoding="utf-8")
    catalog_match = re.search(
        r"window\.FOLIO_BOOK_CATALOG\s*=\s*(\[.*\])\s*;?\s*$",
        catalog_source,
        re.DOTALL,
    )
    if not catalog_match:
        raise RuntimeError("Could not read the existing Open Library catalog.")
    imported_books = json.loads(catalog_match.group(1))
    if len(imported_books) != 1000:
        raise RuntimeError("Expected the existing 1,000 imported book records.")

    app_source = (project_root / "script.js").read_text(encoding="utf-8")
    curated_match = re.search(
        r"const curatedBooks\s*=\s*(\[[\s\S]*?\n\])\s*;",
        app_source,
    )
    if not curated_match:
        raise RuntimeError("Could not read the original curated book records.")
    curated_json = re.sub(
        r'([{,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:',
        r'\1"\2":',
        curated_match.group(1),
    )
    curated_books = json.loads(curated_json)
    books = curated_books + imported_books
    book_ids = [book.get("id") for book in books]
    if len(books) != EXPECTED_BOOK_COUNT or len(set(book_ids)) != EXPECTED_BOOK_COUNT:
        raise RuntimeError("The combined book catalog must contain 1,008 unique books.")
    return books


def initialize_database(database_path=DATABASE_PATH, project_root=PROJECT_ROOT):
    database_path = Path(database_path)
    database_path.parent.mkdir(parents=True, exist_ok=True)
    books = load_books(project_root)
    with database_connection(database_path) as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS books (
                id TEXT PRIMARY KEY,
                title TEXT NOT NULL,
                author TEXT NOT NULL,
                category TEXT NOT NULL,
                price REAL NOT NULL,
                tag TEXT NOT NULL,
                image TEXT NOT NULL,
                cover_id INTEGER,
                description TEXT NOT NULL,
                pages INTEGER,
                year INTEGER
            )
            """
        )
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS contact_messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL DEFAULT '',
                message TEXT NOT NULL,
                received_at TEXT NOT NULL
            )
            """
        )
        connection.execute(
            "CREATE INDEX IF NOT EXISTS idx_contact_messages_received_at "
            "ON contact_messages(received_at)"
        )
        placeholders = ", ".join("?" for _ in BOOK_COLUMNS)
        updates = ", ".join(
            f"{column} = excluded.{column}" for column in BOOK_COLUMNS if column != "id"
        )
        connection.executemany(
            f"""
            INSERT INTO books ({", ".join(BOOK_COLUMNS)})
            VALUES ({placeholders})
            ON CONFLICT(id) DO UPDATE SET {updates}
            """,
            [
                (
                    book["id"],
                    book["title"],
                    book["author"],
                    book["category"],
                    book["price"],
                    book.get("tag", ""),
                    book.get("image", ""),
                    book.get("coverId"),
                    book.get("description", ""),
                    book.get("pages"),
                    book.get("year"),
                )
                for book in books
            ],
        )
    return len(books)


def save_contact(database_path, name, email, subject, message):
    received_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
    with database_connection(database_path) as connection:
        cursor = connection.execute(
            """
            INSERT INTO contact_messages (name, email, subject, message, received_at)
            VALUES (?, ?, ?, ?, ?)
            """,
            (name, email, subject, message, received_at),
        )
        return cursor.lastrowid


def validate_contact(payload):
    if not isinstance(payload, dict):
        raise ValueError("Send the contact form as a JSON object.")

    name = payload.get("name")
    email = payload.get("email")
    subject = payload.get("subject", "")
    message = payload.get("message")
    if not all(isinstance(value, str) for value in (name, email, subject, message)):
        raise ValueError("Name, email, subject, and message must be text.")

    name = name.strip()
    email = email.strip()
    subject = subject.strip()
    message = message.strip()
    if not name or len(name) > 100:
        raise ValueError("Enter a name of 1 to 100 characters.")
    if len(email) > 254 or not EMAIL_PATTERN.fullmatch(email):
        raise ValueError("Enter a valid email address.")
    if len(subject) > 100:
        raise ValueError("Keep the topic to 100 characters or fewer.")
    if not message or len(message) > 5000:
        raise ValueError("Enter a message of 1 to 5,000 characters.")
    return name, email, subject, message


class FolioRequestHandler(SimpleHTTPRequestHandler):
    server_version = "FolioFernLocal/1.0"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(args[2].web_root), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        super().end_headers()

    def translate_path(self, path):
        translated = Path(super().translate_path(path)).resolve()
        root = Path(self.directory).resolve()
        try:
            relative = translated.relative_to(root)
        except ValueError:
            return str(root / "__not_found__")
        if (
            relative.parts
            and relative.parts[0].lower() == "data"
        ) or translated.suffix.lower() in {".py", ".pyc", ".sqlite", ".sqlite3", ".db"}:
            return str(root / "__not_found__")
        return str(translated)

    def send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        request = urlsplit(self.path)
        if request.path == "/api/health":
            try:
                with database_connection(self.server.db_path) as connection:
                    count = connection.execute("SELECT COUNT(*) FROM books").fetchone()[0]
                self.send_json(200, {"ok": True, "books": count})
            except sqlite3.Error:
                self.log_error("Database health check failed.")
                self.send_json(500, {"error": "The local database is unavailable."})
            return
        if request.path == "/api/books":
            self.handle_books(parse_qs(request.query))
            return
        if request.path.startswith("/api/"):
            self.send_json(404, {"error": "That API route was not found."})
            return
        if request.path == "/":
            self.path = "/index.html"
        super().do_GET()

    def handle_books(self, query):
        search = query.get("q", [""])[0].strip()[:100]
        category = query.get("category", [""])[0].strip()[:40]
        try:
            limit = int(query.get("limit", [str(EXPECTED_BOOK_COUNT)])[0])
            offset = int(query.get("offset", ["0"])[0])
        except ValueError:
            self.send_json(400, {"error": "Limit and offset must be whole numbers."})
            return
        if not 1 <= limit <= EXPECTED_BOOK_COUNT or not 0 <= offset <= 100_000:
            self.send_json(400, {"error": "Limit or offset is outside the allowed range."})
            return

        conditions = []
        parameters = []
        if search:
            escaped = search.replace("!", "!!").replace("%", "!%").replace("_", "!_")
            pattern = f"%{escaped}%"
            conditions.append(
                "(title LIKE ? ESCAPE '!' OR author LIKE ? ESCAPE '!' "
                "OR category LIKE ? ESCAPE '!')"
            )
            parameters.extend((pattern, pattern, pattern))
        if category:
            conditions.append("category = ?")
            parameters.append(category)
        where = f" WHERE {' AND '.join(conditions)}" if conditions else ""
        try:
            with database_connection(self.server.db_path) as connection:
                connection.row_factory = sqlite3.Row
                total = connection.execute(
                    f"SELECT COUNT(*) FROM books{where}", parameters
                ).fetchone()[0]
                rows = connection.execute(
                    f"""
                    SELECT {", ".join(BOOK_COLUMNS)}
                    FROM books{where}
                    ORDER BY title COLLATE NOCASE
                    LIMIT ? OFFSET ?
                    """,
                    parameters + [limit, offset],
                ).fetchall()
            results = []
            for row in rows:
                book = dict(row)
                book["coverId"] = book.pop("cover_id")
                results.append(book)
            self.send_json(200, {"books": results, "total": total})
        except sqlite3.Error:
            self.log_error("Book catalog query failed.")
            self.send_json(500, {"error": "The book catalog is unavailable."})

    def do_POST(self):
        if urlsplit(self.path).path != "/api/contact":
            self.send_json(404, {"error": "That API route was not found."})
            return
        if self.headers.get_content_type() != "application/json":
            self.send_json(415, {"error": "Submit the contact form as JSON."})
            return
        try:
            content_length = int(self.headers.get("Content-Length", ""))
        except ValueError:
            self.send_json(400, {"error": "A valid content length is required."})
            return
        if content_length < 1:
            self.send_json(400, {"error": "The contact form is empty."})
            return
        if content_length > MAX_REQUEST_BYTES:
            self.send_json(413, {"error": "The contact form is too large."})
            return
        try:
            payload = json.loads(self.rfile.read(content_length).decode("utf-8"))
            contact = validate_contact(payload)
        except (UnicodeDecodeError, json.JSONDecodeError, ValueError) as error:
            self.send_json(400, {"error": str(error)})
            return
        try:
            message_id = save_contact(self.server.db_path, *contact)
        except sqlite3.Error:
            self.log_error("Could not save a contact message.")
            self.send_json(500, {"error": "Your note could not be saved. Please try again."})
            return
        self.send_json(201, {"ok": True, "id": message_id})


class FolioHTTPServer(ThreadingHTTPServer):
    daemon_threads = False

    def __init__(
        self,
        server_address,
        handler_class=FolioRequestHandler,
        db_path=DATABASE_PATH,
        web_root=PROJECT_ROOT,
    ):
        self.db_path = Path(db_path)
        self.web_root = Path(web_root)
        super().__init__(server_address, handler_class)


def main():
    book_count = initialize_database()
    server = FolioHTTPServer(("127.0.0.1", 8000))
    print(f"Folio & Fern is serving {book_count} books at http://127.0.0.1:8000")
    print(f"SQLite database: {DATABASE_PATH}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping the local bookshop server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
