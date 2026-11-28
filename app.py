import json
import io
import re
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
import urllib.error
import urllib.request
from flask import Flask, jsonify, make_response, render_template, request, send_file
import storage

app = Flask(__name__)
storage.initialize(app.instance_path)


def _parse_ai_json(raw_text: str) -> tuple[str, str]:
    """Extract markdown and summary from the model's JSON response."""
    cleaned = re.sub(r"<think>[\s\S]*?</think>", "", raw_text, flags=re.IGNORECASE).strip()
    fence_match = re.search(r"```(?:json)?\s*([\s\S]*?)```", cleaned)
    if fence_match:
        cleaned = fence_match.group(1).strip()
    try:
        parsed = json.loads(cleaned)
    except json.JSONDecodeError:
        parsed = None
        decoder = json.JSONDecoder()
        for match in re.finditer(r"\{", cleaned):
            try:
                candidate, _ = decoder.raw_decode(cleaned[match.start():])
                if isinstance(candidate, dict):
                    parsed = candidate
                    break
            except json.JSONDecodeError:
                continue
        if parsed is None:
            raise ValueError("AI assistant did not return valid JSON.")
    if not isinstance(parsed, dict):
        raise ValueError("AI assistant response must be a JSON object.")
    updated_md = parsed.get("markdown")
    if not isinstance(updated_md, str) or not updated_md.strip():
        raise ValueError("AI response did not include updated markdown.")
    updated_md = updated_md.strip()
    summary = parsed.get("summary")
    if not isinstance(summary, str) or not summary.strip():
        summary = "Updated notes with AI assistant"
    else:
        summary = summary.strip()
    return updated_md + "\n", summary


def _call_gradio_endpoint(api_name: str, arguments: list) -> list:
    """Submit one public Gradio Space call and wait for its completed result."""
    base_url = "https://ornith-ai-ornith-1-5-122b.hf.space/gradio_api/call"
    payload = json.dumps({"data": arguments}).encode("utf-8")
    req = urllib.request.Request(
        f"{base_url}/{api_name}",
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as response:
        event_id = json.loads(response.read().decode("utf-8")).get("event_id")
    if not event_id:
        raise ValueError("The Hugging Face Space did not return a request ID.")

    result_req = urllib.request.Request(f"{base_url}/{api_name}/{event_id}")
    with urllib.request.urlopen(result_req, timeout=180) as response:
        events = response.read().decode("utf-8")

    result = None
    for line in events.splitlines():
        if not line.startswith("data:"):
            continue
        event_data = line[5:].strip()
        if event_data in ("", "[DONE]"):
            continue
        event = json.loads(event_data)
        if isinstance(event, dict) and isinstance(event.get("output"), dict):
            result = event["output"].get("data")
        elif isinstance(event, list):
            result = event
    if not isinstance(result, list):
        raise ValueError("The Hugging Face Space returned no answer.")
    return result


def _call_huggingface_space(prompt: str) -> tuple[str, str]:
    """Call the public Ornith Gradio Space without requiring a user API key."""
    user_result = _call_gradio_endpoint("user_message", [prompt, []])
    if len(user_result) < 2 or not isinstance(user_result[1], list):
        raise ValueError("The Hugging Face Space did not accept the edit prompt.")
    result = _call_gradio_endpoint("bot_message_1", [user_result[1]])

    for value in result:
        if isinstance(value, str) and value.strip():
            return value.strip(), "Ornith AI"
        if isinstance(value, list):
            for message in reversed(value):
                if not isinstance(message, dict) or message.get("role") != "assistant":
                    continue
                content = message.get("content", [])
                text = "\n".join(part.get("text", "") for part in content if isinstance(part, dict))
                if text.strip():
                    return text.strip(), "Ornith AI"
    raise ValueError("The Hugging Face Space returned an empty answer.")


def _ai_assist_edit(markdown: str, instruction: str, subject: str, grade: str, language: str) -> tuple[str, str, str]:
    """Use the public Ornith Space to modify or enrich lecture markdown."""
    prompt = (
        "You are an AI teaching assistant for ClassNote Saathi.\n"
        "Edit the following lecture notes (Markdown) according to the teacher's instruction.\n"
        f"Context: Subject={subject}, Grade/Class={grade}, Language={language}.\n\n"
        f"Teacher's Instruction:\n{instruction}\n\n"
        f"Current Markdown Notes:\n{markdown}\n\n"
        "Return ONLY a JSON object with two keys:\n"
        '- "markdown": the complete updated Markdown document\n'
        '- "summary": a brief 3-8 word summary of what you changed'
    )

    response, provider = _call_huggingface_space(prompt)
    updated, summary = _parse_ai_json(response)
    return updated, summary, provider


def _add_docx_inline_text(paragraph, text: str) -> None:
    """Write plain text and basic Markdown emphasis as Word runs."""

    def set_font(run, name="Arial"):
        run.font.name = name
        properties = run._element.get_or_add_rPr()
        fonts = properties.rFonts
        if fonts is None:
            fonts = OxmlElement("w:rFonts")
            properties.insert(0, fonts)
        for font_kind in ("ascii", "hAnsi", "eastAsia", "cs"):
            fonts.set(qn(f"w:{font_kind}"), name)

    tokens = re.split(r"(\*\*.+?\*\*|\*[^*]+\*|`[^`]+`)", text)
    for token in tokens:
        if not token:
            continue
        if token.startswith("**") and token.endswith("**"):
            run = paragraph.add_run(token[2:-2])
            run.bold = True
        elif token.startswith("*") and token.endswith("*"):
            run = paragraph.add_run(token[1:-1])
            run.italic = True
        elif token.startswith("`") and token.endswith("`"):
            run = paragraph.add_run(token[1:-1])
            set_font(run, "Consolas")
        else:
            run = paragraph.add_run(token)
        if not (token.startswith("`") and token.endswith("`")):
            set_font(run)


def _make_docx(markdown: str) -> io.BytesIO:
    document = Document()
    section = document.sections[0]
    section.top_margin = Inches(0.7)
    section.bottom_margin = Inches(0.7)
    section.left_margin = Inches(0.8)
    section.right_margin = Inches(0.8)

    normal = document.styles["Normal"]
    normal.font.name = "Arial"
    normal.font.size = Pt(11)
    normal.font.color.rgb = RGBColor(31, 41, 55)
    for style_name in ("Title", "Heading 1", "Heading 2", "Heading 3"):
        style = document.styles[style_name]
        style.font.name = "Arial"
        style.font.color.rgb = RGBColor(15, 35, 55)

    in_code_block = False
    code_lines = []
    for line in markdown.splitlines():
        stripped = line.strip()
        if stripped.startswith("```"):
            if in_code_block:
                paragraph = document.add_paragraph()
                run = paragraph.add_run("\n".join(code_lines))
                run.font.name = "Consolas"
                run.font.size = Pt(9)
                in_code_block = False
                code_lines = []
            else:
                in_code_block = True
            continue
        if in_code_block:
            code_lines.append(line)
            continue
        if not stripped:
            continue

        heading = re.match(r"^(#{1,6})\s+(.*)$", stripped)
        if heading:
            level = min(len(heading.group(1)), 3)
            paragraph = document.add_heading(level=level)
            _add_docx_inline_text(paragraph, heading.group(2))
            continue

        bullet = re.match(r"^[-*+]\s+(.*)$", stripped)
        numbered = re.match(r"^\d+[.)]\s+(.*)$", stripped)
        if bullet:
            paragraph = document.add_paragraph(style="List Bullet")
            _add_docx_inline_text(paragraph, bullet.group(1))
        elif numbered:
            paragraph = document.add_paragraph(style="List Number")
            _add_docx_inline_text(paragraph, numbered.group(1))
        elif stripped.startswith("> "):
            paragraph = document.add_paragraph(style="Quote")
            _add_docx_inline_text(paragraph, stripped[2:])
        else:
            paragraph = document.add_paragraph()
            _add_docx_inline_text(paragraph, stripped)

    if in_code_block and code_lines:
        paragraph = document.add_paragraph()
        run = paragraph.add_run("\n".join(code_lines))
        run.font.name = "Consolas"
        run.font.size = Pt(9)

    output = io.BytesIO()
    document.save(output)
    output.seek(0)
    return output


@app.route("/")
def index():
    """Render the ClassNote Saathi voice-first lecture-to-notes application."""
    response = make_response(render_template("index.html"))
    response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    return response


@app.route("/api/notes", methods=["GET", "POST"])
def notes():
    if request.method == "GET":
        return jsonify(storage.list_notes())

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid note request."}), 400
    markdown = data.get("markdown")
    topic = data.get("topic") or "Untitled Note"
    if not isinstance(markdown, str):
        return jsonify({"error": "Note content is required."}), 400
    if not isinstance(topic, str):
        return jsonify({"error": "Topic must be text."}), 400

    try:
        saved = storage.create_note(markdown, topic.strip() or "Untitled Note")
        return jsonify(saved), 201
    except OSError as exc:
        app.logger.exception("Could not store note file")
        return jsonify({"error": f"Could not store the note file: {exc}"}), 500


@app.route("/api/notes/<int:note_id>", methods=["GET", "PUT"])
def note(note_id):
    if request.method == "GET":
        try:
            saved = storage.get_note(note_id)
        except OSError:
            return jsonify({"error": "The saved note file is missing or unreadable."}), 404
        if saved is None:
            return jsonify({"error": "Saved note not found."}), 404
        return jsonify(saved)

    data = request.get_json(silent=True) or {}
    markdown = data.get("markdown")
    if not isinstance(markdown, str):
        return jsonify({"error": "Note content is required."}), 400
    topic = data.get("topic")
    if topic is not None and not isinstance(topic, str):
        return jsonify({"error": "Topic must be text."}), 400
    try:
        saved = storage.update_note(note_id, markdown, topic.strip() if topic is not None else None)
    except OSError as exc:
        app.logger.exception("Could not update note file")
        return jsonify({"error": f"Could not update the note file: {exc}"}), 500
    if saved is None:
        return jsonify({"error": "Saved note not found."}), 404
    return jsonify(saved)


@app.route("/api/export/docx", methods=["POST"])
def export_docx():
    data = request.get_json(silent=True)
    if not isinstance(data, dict) or not isinstance(data.get("markdown"), str):
        return jsonify({"error": "Note content is required for export."}), 400

    raw_filename = data.get("filename", "ClassNote")
    if not isinstance(raw_filename, str):
        raw_filename = "ClassNote"
    filename = re.sub(r"[^A-Za-z0-9_-]+", "_", raw_filename).strip("_") or "ClassNote"
    if not filename.lower().endswith(".docx"):
        filename += ".docx"

    try:
        document = _make_docx(data["markdown"])
        return send_file(
            document,
            mimetype="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            as_attachment=True,
            download_name=filename,
        )
    except Exception:
        app.logger.exception("Could not export note as DOCX")
        return jsonify({"error": "Could not create the Word document."}), 500


@app.route("/api/ai-assist", methods=["POST"])
def ai_assist():
    """Modify or enrich lecture markdown using an AI assistant."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Invalid AI editor request."}), 400
    markdown = data.get("markdown", "")
    instruction = data.get("instruction") or ""
    if not isinstance(markdown, str):
        return jsonify({"error": "Note content must be text."}), 400
    if not isinstance(instruction, str):
        return jsonify({"error": "Please provide a text instruction for the AI assistant."}), 400
    instruction = instruction.strip()
    subject = data.get("subject", "general")
    grade = str(data.get("grade", "8"))
    language = data.get("language", "en")

    if not instruction:
        return jsonify({"error": "Please provide an instruction for the AI assistant."}), 400

    try:
        updated, summary, provider = _ai_assist_edit(markdown, instruction, subject, grade, language)
        return jsonify({"markdown": updated, "provider": provider, "summary": summary})
    except RuntimeError as exc:
        return jsonify({"error": str(exc)}), 503
    except (urllib.error.URLError, urllib.error.HTTPError, TimeoutError, KeyError, ValueError, json.JSONDecodeError) as exc:
        app.logger.exception("AI assistant request failed")
        return jsonify({"error": f"AI assistant request failed: {exc}"}), 502
    except Exception:
        app.logger.exception("Unexpected AI assistant failure")
        return jsonify({"error": "AI assistant failed unexpectedly. Check the Flask server log for details."}), 502


if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
