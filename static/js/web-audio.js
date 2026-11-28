// ==================== WEB AUDIO API & WAVEFORM ====================
async function initMicWaveform() {
  state.usingRealMic = false;
  try {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
      });
      state.micStream = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 1200;
      bandpass.Q.value = 0.7;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;

      source.connect(bandpass);
      bandpass.connect(analyser);

      state.audioCtx = ctx;
      state.analyser = analyser;
      state.usingRealMic = true;
      if (state.inputMode === 'mic') {
        el.micSourceText.textContent = 'Live Mic (Filtered)';
      }
    }
  } catch (err) {
    state.usingRealMic = false;
    if (state.inputMode === 'mic' && !state.recognition) {
      showSpeechError('Microphone access was blocked or unavailable. Allow mic access or tap Run Classroom Demo.');
    }
  }
}

function stopAudioAndSpeech() {
  if (state.recognition) {
    try { state.recognition.stop(); } catch (e) {}
    state.recognition = null;
  }
  if (state.micStream) {
    state.micStream.getTracks().forEach(t => t.stop());
    state.micStream = null;
  }
  if (state.audioCtx) {
    try { state.audioCtx.close(); } catch (e) {}
    state.audioCtx = null;
  }
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }
}

function drawWaveform() {
  const canvas = el.waveformCanvas;
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
  }
  ctx.scale(dpr, dpr);
  const w = rect.width;
  const h = rect.height;

  const bars = 36;
  const barWidth = (w / bars) * 0.62;
  const gap = (w / bars) * 0.38;
  let dataArray = null;

  if (state.analyser && state.usingRealMic) {
    dataArray = new Uint8Array(state.analyser.frequencyBinCount);
  }

  let t = 0;
  function renderFrame() {
    if (!state.isRecording) return;
    ctx.clearRect(0, 0, w, h);

    if (dataArray && !state.isPaused) {
      state.analyser.getByteFrequencyData(dataArray);
    }

    for (let i = 0; i < bars; i++) {
      let amp = 0.08;
      if (!state.isPaused) {
        if (dataArray) {
          const val = dataArray[i % dataArray.length] / 255;
          amp = Math.max(0.1, val);
        } else {
          // Realistic speech cadence wave
          amp = 0.15 + 0.55 * Math.abs(Math.sin(t * 0.08 + i * 0.35)) * Math.abs(Math.cos(t * 0.03 + i * 0.12));
        }
      }
      const barH = Math.max(4, amp * (h - 10));
      const x = i * (barWidth + gap) + gap / 2;
      const y = (h - barH) / 2;

      ctx.fillStyle = state.noiseAlertActive ? '#F59E0B' : (state.isPaused ? '#64748B' : '#34D399');
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barH, 3);
      ctx.fill();
    }
    t++;
    animFrameId = requestAnimationFrame(renderFrame);
  }
  renderFrame();
}

