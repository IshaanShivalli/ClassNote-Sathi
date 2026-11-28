// ==================== WISPR FLOW AI ASSIST ====================
let isAiRunning = false;

async function runAiAssist(instructionText) {
  if (isAiRunning) return;
  const inputEl = document.getElementById('input-ai-instruction');
  const applyBtn = document.getElementById('btn-apply-ai');
  const instruction = (instructionText || inputEl.value || '').trim();

  if (!instruction) {
    showToast('Type or speak an instruction for Ornith AI');
    return;
  }

  isAiRunning = true;
  const originalLabel = applyBtn.textContent;
  applyBtn.disabled = true;
  applyBtn.textContent = 'Applying...';

  try {
    const res = await fetch('/api/ai-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        markdown: el.textareaEditNote.value,
        instruction,
        subject: state.subject,
        grade: state.grade,
        language: state.language,
      }),
    });
    let data;
    try {
      data = await res.json();
    } catch {
      throw new Error('The AI server returned an unreadable response.');
    }
    if (!res.ok) {
      showToast(data.error || 'Ornith AI could not complete the edit. Try again shortly.');
      return;
    }

    el.textareaEditNote.value = data.markdown;
    el.editModalKb.textContent = `${getByteSizeKB(data.markdown)} KB / 30 KB`;
    inputEl.value = '';
    showToast(data.summary || 'Updated with Ornith AI!');
  } catch (err) {
    showToast(err.message || 'Could not reach the Ornith AI Space. Try again shortly.');
  } finally {
    isAiRunning = false;
    applyBtn.disabled = false;
    applyBtn.textContent = originalLabel;
  }
}

function startAiVoicePrompt() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showToast('Voice prompt requires Chrome/Edge Web Speech API');
    return;
  }

  const voiceBtn = document.getElementById('btn-ai-voice');
  const inputEl = document.getElementById('input-ai-instruction');
  const rec = new SpeechRec();
  rec.lang = typeof getSpeechLangCode === 'function' ? getSpeechLangCode() : 'en-IN';
  rec.continuous = false;
  rec.interimResults = false;
  rec.maxAlternatives = 1;

  voiceBtn.classList.add('bg-rose-100', 'text-rose-700', 'border-rose-300');

  rec.onresult = (event) => {
    const last = event.results[event.results.length - 1];
    if (!last || !last.isFinal) return;
    const raw = last[0].transcript.trim();
    if (!raw) return;
    const cleaned = typeof cleanClassroomSpeech === 'function' ? (cleanClassroomSpeech(raw).clean || raw) : raw;
    inputEl.value = cleaned;
  };

  rec.onerror = () => {
    showToast('Could not capture voice instruction');
  };

  rec.onend = () => {
    voiceBtn.classList.remove('bg-rose-100', 'text-rose-700', 'border-rose-300');
  };

  rec.start();
}

function initAiAssistListeners() {
  const applyBtn = document.getElementById('btn-apply-ai');
  const voiceBtn = document.getElementById('btn-ai-voice');
  const inputEl = document.getElementById('input-ai-instruction');

  if (!applyBtn || !voiceBtn || !inputEl) return;

  applyBtn.addEventListener('click', () => runAiAssist());
  voiceBtn.addEventListener('click', startAiVoicePrompt);
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runAiAssist();
    }
  });

  document.querySelectorAll('button[data-ai-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.getAttribute('data-ai-preset');
      inputEl.value = preset;
      runAiAssist(preset);
    });
  });
}
