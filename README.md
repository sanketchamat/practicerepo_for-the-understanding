<<<<<<< HEAD
# Folio & Fern

## Run the local Python backend

The site uses only the Python standard library. From this folder, run:

```powershell
py server.py
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). The server creates `data/folio_fern.sqlite3` on first launch, imports the existing 8 curated titles and 1,000 additional titles, and preserves saved contact messages across restarts. Keep using the local server rather than opening an HTML file directly so the contact form can reach the API.

The local API provides `GET /api/health`, `GET /api/books`, and `POST /api/contact`. Contact submissions are stored in the local SQLite database; they are not emailed. Checkout and payment processing remain disabled.

This standard-library server is for local development, not public production hosting. A public deployment needs a production WSGI server, HTTPS, and appropriate database, backup, and privacy controls.

## Run backend checks

```powershell
py -m unittest test_server.py
```
=======
# practicerepo_for-the-understanding
>>>>>>> a91c29787ef807c09e6b1e7743d3515b85c3466c
