# ClassNote Saathi

ClassNote Saathi is a voice-first classroom tool for turning lessons into concise, editable study notes. It is designed for Indian school classrooms, including multilingual teaching and subject terminology.

## What it does

- Captures a lesson through the browser microphone or runs a classroom demo.
- Cleans captured speech and organizes it into subject-aware note sections.
- Compiles the lesson into Markdown for review, editing, download, and sharing.
- Exports notes as Word `.docx` files and offers a browser print flow for saving as PDF.
- Saves notes across page refreshes using SQLite metadata and Markdown files.
- Offers an AI editor powered by the public [Ornith-1.5-122B Hugging Face Space](https://huggingface.co/spaces/ornith-ai/Ornith-1.5-122B).

Current setup options cover Classes 6-12, Physics, Mathematics, Biology/Science, Kannada, and Hindi. Teaching language options include Hinglish, Indian English, Kannada, Tamil, and Marathi combinations.

## Run locally

Requirements: Python 3.11 or newer and an internet connection for the hosted AI service and front-end icon/font assets.

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m flask --app app run --debug
```

Open `http://127.0.0.1:5000` in a supported browser. Allow microphone access for live capture. If browser speech recognition is unavailable, use the classroom demo simulator.

The compiled Tailwind stylesheet is checked into `static/css/tailwind.css`, so npm is not needed to run the app. After changing utility classes, install Node.js and run:

```powershell
npm.cmd install
npm.cmd run build
```

## Run with Docker Compose

With Docker Desktop and Compose installed:

```powershell
docker compose up --build
```

Open `http://127.0.0.1:5000`. Compose mounts `./instance` into the container so the database and note files remain on the host when the container is recreated.

## Note storage

`storage.py` owns SQLite initialization and note file operations. On the Flask instance filesystem it creates:

- `instance/classnotes.sqlite3` — note ID, creation date, size, stored path, and topic.
- `instance/notes/note-*.md` — the Markdown content for each note.

The history view loads its records from the database, and opening a record reads its Markdown file. Editing a saved note updates its file and database metadata. Back up the database and the `notes` directory together.

## Export formats

- `.md` downloads the original Markdown.
- `.docx` downloads an editable Word document with headings, lists, and basic emphasis. The `python-docx` dependency is installed with the Python requirements.
- `PDF` opens the browser print dialog for the current note. Choose **Save as PDF** as the destination. This uses the browser's font fallback for Hindi and other scripts.

For hosted deployments, mount durable storage at the Flask instance directory. A container's writable layer may be temporary and can be discarded during replacement or redeployment.

## AI editor and data flow

The AI editor does not use a locally installed model and does not require a user-supplied API key. Flask sends the note text and editing instruction to the public Ornith Space through its Gradio API, then places the returned Markdown in the editor. The teacher must save the edit to persist it.

This sends note content to a third-party hosted service. Confirm that this is acceptable for the class and school before using real lesson material. The Space may be unavailable, queued, or changed independently of this application.

## Main dependencies

- Python 3.11+ and Flask 3+ (`requirements.txt`).
- SQLite, included with Python.
- A modern browser; microphone permission and Web Speech API support are needed for live voice capture.
- Network access to the Hugging Face Space, Lucide CDN, and Google Fonts CDN. Tailwind CSS is built locally.
- Node.js and npm only when rebuilding Tailwind CSS.
- Docker and Docker Compose for the container workflow.

## Project files

- `app.py` — Flask routes and Hugging Face AI request handling.
- `storage.py` — SQLite and Markdown file persistence.
- `templates/index.html` — application interface.
- `static/js/` and `static/css/` — browser behavior and styling.
- `ClassNote_Saathi_Launch_Brief.pdf` — problem, users, dependencies, and suggested launch plan.

## Pilot and launch checklist

1. Confirm microphone and demo flows on the target browsers.
2. Verify notes can be created, reopened, edited, and retained after a container replacement.
3. Review the AI data flow and the Hugging Face Space's current terms before a school pilot.
4. Run a small teacher pilot and measure note usefulness, save/reopen reliability, and time spent preparing notes.
5. Add sign-in and per-teacher note access controls before offering a shared deployment to multiple schools. The current app has no authentication or per-user data separation.

See the [launch brief](ClassNote_Saathi_Launch_Brief.pdf) for the staged plan and proposed pilot gates.
