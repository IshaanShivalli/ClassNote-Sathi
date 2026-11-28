import json
import re
import urllib.error
import urllib.request
from flask import Flask, jsonify, render_template, request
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
    updated_md = (parsed.get("markdown") or "").strip()
    summary = (parsed.get("summary") or "Updated notes with AI assistant").strip()
    if not updated_md:
        raise ValueError("AI response did not include updated markdown.")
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


@app.route("/")
def index():
    """Render the ClassNote Saathi voice-first lecture-to-notes application."""
    return render_template("index.html")


@app.route("/api/notes", methods=["GET", "POST"])
def notes():
    if request.method == "GET":
        return jsonify(storage.list_notes())

    data = request.get_json(silent=True) or {}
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


@app.route("/api/ai-assist", methods=["POST"])
def ai_assist():
    """Modify or enrich lecture markdown using an AI assistant."""
    data = request.get_json(silent=True) or {}
    markdown = data.get("markdown", "")
    instruction = (data.get("instruction") or "").strip()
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
        return jsonify({"error": f"AI assistant request failed: {exc}"}), 502


if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
