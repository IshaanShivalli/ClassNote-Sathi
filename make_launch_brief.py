from fpdf import FPDF


OUTPUT = "ClassNote_Saathi_Launch_Brief.pdf"


class BriefPDF(FPDF):
    def header(self):
        self.set_fill_color(15, 35, 55)
        self.rect(0, 0, 210, 12, "F")
        self.set_xy(15, 4)
        self.set_text_color(220, 245, 241)
        self.set_font("Helvetica", "B", 8)
        self.cell(0, 4, "CLASSNOTE SAATHI  /  PRODUCT LAUNCH BRIEF", 0, 0, "L")
        self.set_text_color(28, 43, 58)
        self.set_y(19)

    def footer(self):
        self.set_y(-13)
        self.set_draw_color(215, 225, 230)
        self.line(15, self.get_y(), 195, self.get_y())
        self.set_y(-11)
        self.set_font("Helvetica", "", 8)
        self.set_text_color(100, 116, 128)
        self.cell(0, 6, f"Internal planning brief  |  28 Nov 2026  |  {self.page_no()}", 0, 0, "R")


pdf = BriefPDF(format="A4")
pdf.set_margins(16, 20, 16)
pdf.set_auto_page_break(auto=True, margin=18)


def title(kicker, heading, subheading=None):
    pdf.set_text_color(13, 148, 136)
    pdf.set_font("Helvetica", "B", 9)
    pdf.cell(0, 6, kicker.upper())
    pdf.ln(6)
    pdf.set_text_color(15, 35, 55)
    pdf.set_font("Helvetica", "B", 24)
    pdf.set_x(pdf.l_margin)
    pdf.multi_cell(0, 11, heading)
    if subheading:
        pdf.set_text_color(83, 101, 116)
        pdf.set_font("Helvetica", "", 10)
        pdf.set_x(pdf.l_margin)
        pdf.multi_cell(0, 6, subheading)
    pdf.ln(3)


def section(heading, body, color=(15, 35, 55)):
    pdf.set_text_color(*color)
    pdf.set_font("Helvetica", "B", 13)
    pdf.set_x(pdf.l_margin)
    pdf.multi_cell(0, 7, heading)
    pdf.set_text_color(45, 57, 69)
    pdf.set_font("Helvetica", "", 10)
    pdf.set_x(pdf.l_margin)
    pdf.multi_cell(0, 5.4, body)
    pdf.ln(2.3)


def bullets(items):
    pdf.set_font("Helvetica", "", 9.5)
    pdf.set_text_color(45, 57, 69)
    for item in items:
        pdf.set_x(20)
        pdf.multi_cell(0, 5.2, "- " + item)
    pdf.ln(2)


def callout(label, body, fill=(232, 247, 244)):
    y = pdf.get_y()
    pdf.set_fill_color(*fill)
    pdf.set_draw_color(13, 148, 136)
    pdf.rect(16, y, 178, 22, "DF")
    pdf.set_xy(20, y + 3)
    pdf.set_text_color(13, 100, 94)
    pdf.set_font("Helvetica", "B", 9)
    pdf.cell(0, 5, label.upper(), ln=1)
    pdf.set_x(20)
    pdf.set_text_color(45, 57, 69)
    pdf.set_font("Helvetica", "", 9)
    pdf.multi_cell(170, 5, body)
    pdf.set_y(y + 26)


# Page 1: the problem, users, and product promise.
pdf.add_page()
title(
    "Product brief  |  Prototype to pilot",
    "Turn classroom talk into usable study notes.",
    "Problem, users, dependencies, and a practical launch plan for ClassNote Saathi.",
)
callout(
    "Product in one sentence",
    "A voice-first web app for Indian school teachers to capture a lesson, clean the transcript, compile concise Markdown notes, and share or revise them.",
)
section("The problem to validate", "Teachers often spend time after class turning spoken explanations into clear, structured notes. Multilingual speech, classroom noise, and hurried delivery can make a generic transcript hard to use. Students then rely on incomplete notes or wait for a teacher to rewrite the lesson. These are product hypotheses; the project has not yet documented pilot research or measured the size of the problem.")
section("Who it is for", "Primary users are teachers in Indian schools, especially teachers who explain concepts aloud and want to produce revision material quickly. The current setup covers Classes 6-12, Physics, Mathematics, Biology/Science, Kannada, and Hindi. Students are the beneficiaries who read, revise, and share the resulting notes.")
section("Initial target segment", "Start with a small group of Classes 8-10 teachers teaching Physics, Mathematics, or Science. Include teachers using Hinglish or Indian English, then add a Kannada or Hindi language-class pilot. This narrows the first feedback loop while staying within the current subject and language selectors.")
section("What the prototype already does", "It offers live microphone capture and a demo simulator, speech cleanup and subject-aware terms, compiled Markdown notes, an edit flow, Markdown and Word downloads, browser print-to-PDF, WhatsApp sharing, and a history backed by SQLite metadata plus Markdown files. An AI editor sends the note and instruction to the Ornith-1.5-122B Hugging Face Space.")

# Page 2: dependency map and launch blockers.
pdf.add_page()
title("Operating model", "What launch depends on", "The product is a web app with a hosted AI dependency and local file-backed persistence.")
section("Runtime and storage", "Python 3.11 in the Docker image; Flask 3 or newer; python-docx for Word export; SQLite from Python's standard library. PDF export uses the browser's print-to-PDF flow. Database: instance/classnotes.sqlite3. Note files: instance/notes/*.md. The hosting platform must preserve the instance directory across container replacement, and backups must cover both the database and note files.")
section("Browser and network", "Microphone access and browser speech recognition depend on user permissions and browser support; the interface offers a demo simulator as a fallback. A hosted release should use HTTPS. Tailwind CSS is compiled locally; Lucide icons and Inter fonts still load from external CDNs, so the page depends on network access to those hosts.")
section("Hosted AI", "AI editing calls the public Gradio endpoints of the Ornith-1.5-122B Space. The app does not ask the teacher to enter an API key, but it does send note text and instructions to a third-party hosted service. Availability, queue time, endpoint behavior, model output format, and data handling are outside this app's control. Disclose this data flow and verify the Space's terms before a school pilot.")
callout(
    "Persistence requirement",
    "The Docker image must include storage.py, and the host must preserve /app/instance. Compose now mounts ./instance locally; hosted deployments still need a durable volume for the database and note files.",
    fill=(255, 244, 225),
)
section("Before more than a private pilot", "The app has no sign-in or per-teacher note isolation. A shared deployment would expose saved notes to anyone who can reach the app. Add authentication and ownership checks before inviting multiple schools or making it publicly accessible. Define retention and deletion behavior, and explain where audio/transcripts and AI prompts go.")

# Page 3: staged launch and measurable gates.
pdf.add_page()
title("Launch sequence", "A four-stage path to a safe pilot", "Suggested plan; durations begin after the deployment blockers are cleared.")
section("Stage 0  |  Readiness (about 1 week)", "Fix the Docker copy and persistent-volume configuration. Verify a note survives page refresh, app restart, and container replacement. Add a clear AI data notice, a way to delete notes, basic error logging, and a short teacher onboarding guide. Review browser microphone support and confirm AI Space endpoint behavior under realistic requests.")
section("Stage 1  |  Internal alpha (1 week)", "Use the demo simulator and microphone flow with the product team and 2-3 teachers. Try quiet and noisy rooms, short and long classes, Hinglish/Indian English, and one Indian-language workflow. Record failures and confusing moments; avoid real student personal information during this stage.")
section("Stage 2  |  School pilot (2-4 weeks)", "Invite 5-10 teachers from one or two schools, with school approval. Focus on Classes 8-10 and the subjects supported today. Give a short setup session, collect weekly feedback, and track completion, note quality, time saved, and whether teachers actually share or reuse notes. Keep the pilot limited until authentication and note access boundaries are in place.")
section("Stage 3  |  Expand or revise", "Fix the highest-frequency failures, confirm data deletion and backup restore, and review the AI provider's current service terms. Expand by school only after access control, persistent storage, monitoring, and a support contact are ready. If AI availability or note quality is inconsistent, pause expansion and improve the fallback workflow.")
section("Proposed go/no-go measures", "Set baselines during the alpha. Suggested pilot gates: at least 90% of completed sessions save and reopen correctly; at least 4 of 5 pilot teachers say the notes are useful enough to reuse; no unresolved cross-user access or data-loss issue; and a documented recovery procedure for the database and note files. Treat these as targets to validate, not current performance claims.")
callout(
    "Launch decision",
    "Proceed to a controlled pilot after persistent storage and note access boundaries are addressed. Do not present AI uptime, transcription accuracy, or time saved as proven until the pilot measures them.",
)

pdf.output(OUTPUT)
print(OUTPUT)
