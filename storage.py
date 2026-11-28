"""SQLite metadata and Markdown file storage for saved classroom notes."""

import os
import sqlite3
from contextlib import contextmanager
from datetime import datetime


_instance_path = None
_notes_dir = None
_database_path = None


def initialize(instance_path: str) -> None:
    """Configure storage paths and create the database and notes directory."""
    global _instance_path, _notes_dir, _database_path
    _instance_path = instance_path
    _notes_dir = os.path.join(instance_path, "notes")
    _database_path = os.path.join(instance_path, "classnotes.sqlite3")
    os.makedirs(_notes_dir, exist_ok=True)
    with _db_session() as connection:
        connection.execute(
            """CREATE TABLE IF NOT EXISTS notes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                date_created TEXT NOT NULL,
                size_kb REAL NOT NULL,
                stored_path TEXT NOT NULL,
                topic TEXT NOT NULL
            )"""
        )


def _connect_db():
    if _database_path is None:
        raise RuntimeError("Note storage has not been initialized.")
    os.makedirs(_instance_path, exist_ok=True)
    connection = sqlite3.connect(_database_path)
    connection.row_factory = sqlite3.Row
    return connection


@contextmanager
def _db_session():
    connection = _connect_db()
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def _record(row) -> dict:
    return {
        "id": row["id"],
        "date_created": row["date_created"],
        "size_kb": row["size_kb"],
        "stored_path": row["stored_path"],
        "topic": row["topic"],
    }


def _write_note_file(note_id: int, markdown: str) -> str:
    filename = f"note-{note_id:06d}.md"
    final_path = os.path.join(_notes_dir, filename)
    with open(final_path + ".tmp", "w", encoding="utf-8", newline="\n") as note_file:
        note_file.write(markdown)
    os.replace(final_path + ".tmp", final_path)
    return os.path.relpath(final_path, _instance_path).replace(os.sep, "/")


def _read_note_file(stored_path: str) -> str:
    filename = os.path.basename(stored_path)
    if not filename.startswith("note-") or not filename.endswith(".md"):
        raise FileNotFoundError("Invalid saved note path.")
    with open(os.path.join(_notes_dir, filename), "r", encoding="utf-8") as note_file:
        return note_file.read()


def list_notes() -> list[dict]:
    with _db_session() as connection:
        rows = connection.execute(
            "SELECT id, date_created, size_kb, stored_path, topic FROM notes ORDER BY id DESC"
        ).fetchall()
    return [_record(row) for row in rows]


def create_note(markdown: str, topic: str) -> dict:
    size_kb = round(len(markdown.encode("utf-8")) / 1024, 2)
    created_at = datetime.now().astimezone().isoformat(timespec="seconds")
    with _db_session() as connection:
        cursor = connection.execute(
            "INSERT INTO notes (date_created, size_kb, stored_path, topic) VALUES (?, ?, ?, ?)",
            (created_at, size_kb, "", topic),
        )
        note_id = cursor.lastrowid
        stored_path = _write_note_file(note_id, markdown)
        connection.execute("UPDATE notes SET stored_path = ? WHERE id = ?", (stored_path, note_id))
        row = connection.execute(
            "SELECT id, date_created, size_kb, stored_path, topic FROM notes WHERE id = ?", (note_id,)
        ).fetchone()
    return {**_record(row), "markdown": markdown}


def get_note(note_id: int) -> dict | None:
    with _db_session() as connection:
        row = connection.execute(
            "SELECT id, date_created, size_kb, stored_path, topic FROM notes WHERE id = ?", (note_id,)
        ).fetchone()
    if row is None:
        return None
    return {**_record(row), "markdown": _read_note_file(row["stored_path"])}


def update_note(note_id: int, markdown: str, topic: str | None) -> dict | None:
    with _db_session() as connection:
        row = connection.execute(
            "SELECT id FROM notes WHERE id = ?", (note_id,)
        ).fetchone()
    if row is None:
        return None

    size_kb = round(len(markdown.encode("utf-8")) / 1024, 2)
    stored_path = _write_note_file(note_id, markdown)
    with _db_session() as connection:
        connection.execute(
            "UPDATE notes SET size_kb = ?, stored_path = ?, topic = COALESCE(?, topic) WHERE id = ?",
            (size_kb, stored_path, topic, note_id),
        )
        updated = connection.execute(
            "SELECT id, date_created, size_kb, stored_path, topic FROM notes WHERE id = ?", (note_id,)
        ).fetchone()
    return {**_record(updated), "markdown": markdown}
