// ==================== WEB SPEECH API ====================
function getSpeechLangCode() {
  const map = {
    'hinglish': 'en-IN',
    'en-in': 'en-IN',
    'kn-en': 'en-IN',
    'ta-en': 'en-IN',
    'mr-en': 'en-IN',
    'kn-pure': 'kn-IN',
    'hi-pure': 'hi-IN'
  };
  return map[state.language] || 'en-IN';
}

function showSpeechError(reason) {
  el.speechErrorReason.textContent = reason;
  el.speechErrorBanner.classList.remove('hidden');
  el.interimBox.classList.add('hidden');
}

function startSpeechRecognitionSync() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showSpeechError('This browser does not support Web Speech API. Use Chrome/Edge for live voice, or tap Run Classroom Demo.');
    return;
  }

  try {
    const rec = new SpeechRec();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = getSpeechLangCode();

    rec.onstart = () => {
      el.speechErrorBanner.classList.add('hidden');
      el.micSourceText.textContent = 'Live Mic (Voice-to-Text ON)';
    };

    rec.onresult = (event) => {
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          const transcript = res[0].transcript.trim();
          if (transcript) {
            const processed = cleanClassroomSpeech(transcript);
            addLectureBlock(processed);
          }
        } else {
          interimTranscript += res[0].transcript;
        }
      }

      if (interimTranscript.trim()) {
        el.interimBox.classList.remove('hidden');
        el.interimText.textContent = interimTranscript.trim();
      } else {
        el.interimBox.classList.add('hidden');
      }
    };

    rec.onerror = (event) => {
      if (event.error === 'no-speech' || event.error === 'aborted') return;
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        showSpeechError('Microphone or Speech-to-Text permission was blocked in this preview/browser. Allow mic access or tap Run Classroom Demo.');
      } else if (event.error === 'network') {
        showSpeechError('Browser Speech-to-Text requires an active connection in Chrome/Edge, or you can tap Run Classroom Demo.');
      } else {
        showSpeechError(`Speech recognition error (${event.error}). Try typing below or tap Run Classroom Demo.`);
      }
    };

    rec.onend = () => {
      el.interimBox.classList.add('hidden');
      if (state.isRecording && !state.isPaused && state.inputMode === 'mic') {
        try { rec.start(); } catch (e) {}
      }
    };

    rec.start();
    state.recognition = rec;
  } catch (e) {
    showSpeechError('Could not start browser speech recognition. Try Chrome/Edge or tap Run Classroom Demo.');
  }
}

