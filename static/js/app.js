// ==================== DOMAIN DICTIONARIES & SAMPLE LECTURES ====================
const SUBJECT_DICTIONARIES = {
  physics: {
    label: 'Physics',
    terms: ["Ohm's Law", "Potential Difference (V)", "Electric Current (I)", "Resistance (R)", "V = I × R", "1 Volt / 1 Ampere", "Nichrome Wire", "Ammeter", "Voltmeter"],
    mishearings: [
      { wrong: /\b(om's law|home's law|ohm law)\b/gi, right: "Ohm's Law", alts: ["Ohm's Law", "Kirchhoff's Law", "Joule's Law"] },
      { wrong: /\b(bold meter|bolt meter)\b/gi, right: "Voltmeter", alts: ["Voltmeter", "Ammeter", "Galvanometer"] },
      { wrong: /\b(a meter|am meter)\b/gi, right: "Ammeter", alts: ["Ammeter", "Voltmeter"] },
      { wrong: /\b(v equal to i r|v equals i r)\b/gi, right: "V = I × R", alts: ["V = I × R", "R = V / I", "P = V × I"] }
    ]
  },
  math: {
    label: 'Mathematics',
    terms: ["Quadratic Equation", "ax² + bx + c = 0", "Discriminant (D = b² − 4ac)", "Quadratic Formula", "Real & Distinct Roots", "Factorization"],
    mishearings: [
      { wrong: /\b(discriminate|discreet minute)\b/gi, right: "Discriminant", alts: ["Discriminant", "Determinant", "Denominator"] },
      { wrong: /\b(a x square|ax square)\b/gi, right: "ax²", alts: ["ax²", "x²", "bx²"] }
    ]
  },
  biology: {
    label: 'Biology / Science',
    terms: ["Photosynthesis", "Chlorophyll", "Stomata", "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂", "Autotrophic Nutrition", "Guard Cells"],
    mishearings: [
      { wrong: /\b(chloroform|color fill)\b/gi, right: "Chlorophyll", alts: ["Chlorophyll", "Chloroplast", "Cytoplasm"] },
      { wrong: /\b(stomach ta|stoma ta)\b/gi, right: "Stomata", alts: ["Stomata", "Stroma"] }
    ]
  },
  kannada: {
    label: 'Kannada Language',
    terms: ["ವ್ಯಾಕರಣ (Grammar)", "ಸಂಧಿ (Sandhi)", "ಸಮಾಸ (Samasa)", "ತತ್ಸಮ - ತದ್ಭವ", "ಕವಿ ಪರಿಚಯ (Poet Intro)", "ಭಾವಾರ್ಥ (Meaning)"],
    mishearings: [
      { wrong: /\b(sandy|sunday)\b/gi, right: "ಸಂಧಿ (Sandhi)", alts: ["ಸಂಧಿ (Sandhi)", "ಸಮಾಸ (Samasa)"] }
    ]
  },
  hindi: {
    label: 'Hindi Language',
    terms: ["व्याकरण (Grammar)", "संधि विच्छेद", "समास (Samas)", "दोहा भावार्थ", "कबीर के दोहे", "अलंकार (Alankar)"],
    mishearings: [
      { wrong: /\b(sandi|sandy)\b/gi, right: "संधि (Sandhi)", alts: ["संधि (Sandhi)", "समास (Samas)"] }
    ]
  }
};

const LECTURE_SCRIPTS = {
  physics: [
    {
      raw: "Good morning class 10! Rohan and Karthik, keep quiet and sit down. Open your NCERT textbook to page 203. Uh, today we are starting Ohm's Law.",
      section: "Topic Introduction",
      clean: "Today's lesson covers Ohm's Law (NCERT Class 10, Electricity), which establishes the relationship between electric current and potential difference across a metallic conductor.",
      clutter: ["Rohan and Karthik, keep quiet and sit down.", "Open your NCERT textbook to page 203.", "Uh,"]
    },
    {
      raw: "Samjhe na? Matlab jab temperature constant rehta hai, the current I flowing through a wire is directly proportional to the potential difference V across its ends.",
      section: "Key Definition",
      clean: "Ohm's Law Statement: At constant temperature, the electric current (I) flowing through a metallic conductor is directly proportional to the potential difference (V) across its ends.",
      clutter: ["Samjhe na?", "Matlab"]
    },
    {
      raw: "Back benchers, stop talking! Eyes on the board. So V proportional to I, which gives us the formula V equals I R, where R is Resistance measured in Ohms.",
      section: "Formula Breakdown",
      clean: "Formula Derivation:\n• V ∝ I (at constant temperature)\n• V = I × R\n• R = V / I (where R is Resistance in Ohms, Ω; V is in Volts; I is in Amperes).",
      clutter: ["Back benchers, stop talking!", "Eyes on the board."]
    },
    {
      raw: "Ek example solve karte hain. Suppose potential difference is 12 Volts and resistance is 4 Ohms. Then I = V by R = 12 by 4 = 3 Amperes. Simple, right?",
      section: "Worked Example",
      clean: "Worked Problem:\nGiven: Potential Difference (V) = 12 V, Resistance (R) = 4 Ω\nFind: Current (I)\nSolution: I = V / R = 12 / 4 = 3 A.",
      clutter: ["Ek example solve karte hain.", "Simple, right?"]
    },
    {
      raw: "Bell bajne wali hai. Homework note karo: Solve NCERT Exercise questions 1 to 4 on page 209 and draw the V-I graph in your fair notebook.",
      section: "Homework Assignment",
      clean: "Homework:\n• Solve NCERT Exercise Questions 1 to 4 (Electricity chapter).\n• Draw the V–I linear graph for a nichrome wire in your notebook.",
      clutter: ["Bell bajne wali hai.", "Homework note karo:"]
    }
  ],
  math: [
    {
      raw: "Silence everyone! Keep quiet and look at the board. Uh, today we will solve Quadratic Equations using the Quadratic Formula.",
      section: "Topic Introduction",
      clean: "A Quadratic Equation in variable x has the standard form ax² + bx + c = 0, where a, b, c are real numbers and a ≠ 0.",
      clutter: ["Silence everyone! Keep quiet and look at the board.", "Uh,"]
    },
    {
      raw: "Dekho, pehle Discriminant D nikalna hai. D equals b square minus 4 a c. Agar D greater than zero hai, toh two distinct real roots milenge.",
      section: "Formula Breakdown",
      clean: "Discriminant & Root Nature:\n• Discriminant: D = b² − 4ac\n• If D > 0: Two distinct real roots\n• If D = 0: Two equal real roots\n• If D < 0: No real roots",
      clutter: ["Dekho,"]
    },
    {
      raw: "Open page 81, wait—don't talk! Let's apply x = (−b ± √D) / 2a on x² − 5x + 6 = 0. Here a=1, b=−5, c=6, so D = 25 − 24 = 1, giving roots x = 3 and x = 2.",
      section: "Worked Example",
      clean: "Worked Example: Solve x² − 5x + 6 = 0\n• Coefficients: a = 1, b = −5, c = 6\n• D = (−5)² − 4(1)(6) = 25 − 24 = 1\n• x = (5 ± √1) / 2 → Roots are x = 3 and x = 2.",
      clutter: ["Open page 81, wait—don't talk!"]
    },
    {
      raw: "For homework, complete Exercise 4.3, Questions 1 and 2 before tomorrow's first period.",
      section: "Homework Assignment",
      clean: "Homework:\n• Complete Exercise 4.3, Questions 1 and 2 before tomorrow's class.",
      clutter: []
    }
  ],
  biology: [
    {
      raw: "Good morning! Last bench, stop whispering. Today's topic is Photosynthesis in green plants.",
      section: "Topic Introduction",
      clean: "Photosynthesis is the autotrophic process by which green plants convert sunlight, carbon dioxide, and water into glucose and oxygen.",
      clutter: ["Last bench, stop whispering."]
    },
    {
      raw: "Kannada dalli helbekandre, harithu (Chlorophyll) sunlight absorb maadutte. Formula note maadi: 6CO2 + 6H2O in presence of sunlight and chlorophyll gives C6H12O6 + 6O2.",
      section: "Formula Breakdown",
      clean: "Balanced Chemical Equation:\n• 6CO₂ + 6H₂O —(Sunlight / Chlorophyll)→ C₆H₁₂O₆ + 6O₂\n• Chlorophyll in chloroplasts absorbs light energy; Stomata regulate CO₂ intake.",
      clutter: ["Kannada dalli helbekandre,", "Formula note maadi:"]
    },
    {
      raw: "Homework: Draw a neat labelled diagram of open and closed Stomata showing Guard Cells.",
      section: "Homework Assignment",
      clean: "Homework:\n• Draw a neat labelled diagram of open and closed Stomata showing Guard Cells.",
      clutter: []
    }
  ],
  kannada: [
    {
      raw: "ಎಲ್ಲರೂ ಶಾಂತವಾಗಿರಿ! ಪುಟ ಸಂಖ್ಯೆ ೪೨ ತೆರೆಯಿರಿ. ಇಂದು ನಾವು ಕನ್ನಡ ವ್ಯಾಕರಣದ 'ಸಂಧಿ' (Sandhi) ಬಗ್ಗೆ ಕಲಿಯೋಣ.",
      section: "ವಿಷಯ ಪರಿಚಯ (Topic Intro)",
      clean: "ಇಂದಿನ ಪಾಠ: ಕನ್ನಡ ವ್ಯಾಕರಣ — ಸಂಧಿ ಪ್ರಕರಣ.\nಎರಡು ಅಕ್ಷರಗಳು ಕಾಲವಿಳಂಬವಿಲ್ಲದೆ ಒಂದಕ್ಕೊಂದು ಸೇರುವುದನ್ನು 'ಸಂಧಿ' ಎನ್ನುವರು.",
      clutter: ["ಎಲ್ಲರೂ ಶಾಂತವಾಗಿರಿ! ಪುಟ ಸಂಖ್ಯೆ ೪೨ ತೆರೆಯಿರಿ."]
    },
    {
      raw: "ಉದಾಹರಣೆಗೆ: ಮಳೆ + ಕಾಲ = ಮಳೆಗಾಲ (ಆದೇಶ ಸಂಧಿ). ಹಾಗೆಯೇ ಹೊಸ + ಕನ್ನಡ = ಹೊಸಗನ್ನಡ.",
      section: "ಉದಾಹರಣೆಗಳು (Examples)",
      clean: "ಪ್ರಮುಖ ಉದಾಹರಣೆಗಳು:\n• ಮಳೆ + ಕಾಲ = ಮಳೆಗಾಲ (ಆದೇಶ ಸಂಧಿ)\n• ಹೊಸ + ಕನ್ನಡ = ಹೊಸಗನ್ನಡ (ಆದೇಶ ಸಂಧಿ)",
      clutter: []
    },
    {
      raw: "ಗೃಹಪಾಠ: ನಾಳೆ ಬರುವಾಗ ೫ ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ ಪದಗಳನ್ನು ಬರೆದುಕೊಂಡು ಬನ್ನಿ.",
      section: "ಗೃಹಪಾಠ (Homework)",
      clean: "ಗೃಹಪಾಠ:\n• ೫ ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ ಉದಾಹರಣೆಗಳನ್ನು ವಿಗ್ರಹಿಸಿ ಬರೆಯಿರಿ.",
      clutter: []
    }
  ],
  hindi: [
    {
      raw: "सब शांत हो जाइए! किताब का पेज नंबर 34 खोलिए। आज हम कबीर के दोहे और उसका भावार्थ समझेंगे।",
      section: "विषय परिचय (Topic Intro)",
      clean: "आज का विषय: कबीर के दोहे — भावार्थ एवं मुख्य शिक्षा।",
      clutter: ["सब शांत हो जाइए! किताब का पेज नंबर 34 खोलिए।"]
    },
    {
      raw: "कबीर जी कहते हैं: 'ऐसी वाणी बोलिए, मन का आपा खोए।' इसका अर्थ है कि हमें अहंकार छोड़कर मधुर वाणी बोलनी चाहिए।",
      section: "मुख्य भावार्थ (Key Meaning)",
      clean: "दोहा भावार्थ:\n• पंक्ति: \"ऐसी वाणी बोलिए, मन का आपा खोए।\"\n• अर्थ: हमें अपना अहंकार त्यागकर ऐसी मीठी वाणी बोलनी चाहिए जिससे दूसरों को सुख और स्वयं को शांति मिले।",
      clutter: []
    },
    {
      raw: "गृहकार्य: इस दोहे का भावार्थ और 2 पर्यायवाची शब्द कॉपी में लिखकर लाएं।",
      section: "गृहकार्य (Homework)",
      clean: "गृहकार्य:\n• कबीर के दोहे का भावार्थ अपने शब्दों में लिखें और 'वाणी' के 2 पर्यायवाची शब्द लिखें।",
      clutter: []
    }
  ]
};

// ==================== APPLICATION STATE ====================
const state = {
  view: 'setup', // 'setup' | 'active' | 'compiled'
  subject: 'physics',
  grade: '10',
  language: 'hinglish',
  topic: "Electricity: Ohm's Law & Resistance",
  autoDetect: true,
  isRecording: false,
  isPaused: false,
  elapsedSeconds: 0,
  showClutter: false,
  blocks: [],
  compiledMarkdown: '',
  history: [],
  currentNoteId: null,
  simIndex: 0,
  micStream: null,
  audioCtx: null,
  analyser: null,
  recognition: null,
  usingRealMic: false,
  inputMode: 'mic',
  noiseAlertActive: false
};

let timerInterval = null;
let simInterval = null;
let animFrameId = null;
let quietCounter = 0;

// ==================== DOM ELEMENTS ====================
const el = {
  viewSetup: document.getElementById('view-setup'),
  viewActive: document.getElementById('view-active'),
  viewCompiled: document.getElementById('view-compiled'),
  selectSubject: document.getElementById('select-subject'),
  selectGrade: document.getElementById('select-grade'),
  selectLanguage: document.getElementById('select-language'),
  inputTopic: document.getElementById('input-topic'),
  toggleAutodetect: document.getElementById('toggle-autodetect'),
  dictBadge: document.getElementById('dict-badge'),
  dictTermsPreview: document.getElementById('dict-terms-preview'),
  btnStartLecture: document.getElementById('btn-start-lecture'),
  btnEndShare: document.getElementById('btn-end-share'),
  btnBellEnd: document.getElementById('btn-bell-end'),
  btnPauseResume: document.getElementById('btn-pause-resume'),
  btnSimNoise: document.getElementById('btn-sim-noise'),
  btnDismissNoise: document.getElementById('btn-dismiss-noise'),
  noiseBanner: document.getElementById('noise-warning-banner'),
  bellBanner: document.getElementById('bell-prompt-banner'),
  recordingTimer: document.getElementById('recording-timer'),
  statusLabel: document.getElementById('status-label'),
  micSourceText: document.getElementById('mic-source-text'),
  btnToggleSim: document.getElementById('btn-toggle-sim'),
  speechErrorBanner: document.getElementById('speech-error-banner'),
  speechErrorReason: document.getElementById('speech-error-reason'),
  btnFallbackDemo: document.getElementById('btn-fallback-demo'),
  interimBox: document.getElementById('interim-transcript-box'),
  interimText: document.getElementById('interim-transcript-text'),
  waveformCanvas: document.getElementById('waveform-canvas'),
  liveBlocksContainer: document.getElementById('live-blocks-container'),
  btnToggleClutter: document.getElementById('btn-toggle-clutter'),
  formInjectLine: document.getElementById('form-inject-line'),
  inputCustomSpeech: document.getElementById('input-custom-speech'),
  compiledSizeKb: document.getElementById('compiled-size-kb'),
  headerPayloadPill: document.getElementById('header-payload-pill'),
  headerKb: document.getElementById('header-kb'),
  compiledNoteRender: document.getElementById('compiled-note-render'),
  btnShareWhatsapp: document.getElementById('btn-share-whatsapp'),
  btnCopySummary: document.getElementById('btn-copy-summary'),
  btnDownloadMd: document.getElementById('btn-download-md'),
  btnExportPdf: document.getElementById('btn-export-pdf'),
  btnExportDocx: document.getElementById('btn-export-docx'),
  btnOpenEditModal: document.getElementById('btn-open-edit-modal'),
  btnNewLecture: document.getElementById('btn-new-lecture'),
  modalTermFix: document.getElementById('modal-term-fix'),
  btnCloseTermModal: document.getElementById('btn-close-term-modal'),
  termModalCurrent: document.getElementById('term-modal-current'),
  termOptionsList: document.getElementById('term-options-list'),
  modalEditNote: document.getElementById('modal-edit-note'),
  btnCloseEditModal: document.getElementById('btn-close-edit-modal'),
  btnCancelEdit: document.getElementById('btn-cancel-edit'),
  btnSaveEdit: document.getElementById('btn-save-edit'),
  textareaEditNote: document.getElementById('textarea-edit-note'),
  editModalKb: document.getElementById('edit-modal-kb'),
  modalWhatsapp: document.getElementById('modal-whatsapp-preview'),
  btnCloseWaModal: document.getElementById('btn-close-wa-modal'),
  waPreviewBody: document.getElementById('wa-preview-body'),
  waPreviewKb: document.getElementById('wa-preview-kb'),
  btnWaCopy: document.getElementById('btn-wa-copy'),
  linkWaOpen: document.getElementById('link-wa-open'),
  btnSavedNotes: document.getElementById('btn-saved-notes'),
  historyCount: document.getElementById('history-count'),
  modalHistory: document.getElementById('modal-history'),
  btnCloseHistory: document.getElementById('btn-close-history'),
  historyList: document.getElementById('history-list'),
  toast: document.getElementById('toast'),
  toastMsg: document.getElementById('toast-msg')
};

// ==================== HELPERS ====================
function showToast(msg) {
  el.toastMsg.textContent = msg;
  el.toast.classList.remove('hidden');
  setTimeout(() => el.toast.classList.add('hidden'), 2600);
}

function getByteSizeKB(str) {
  const bytes = new Blob([str]).size;
  return (bytes / 1024).toFixed(2);
}

function updateHistoryCount() {
  el.historyCount.textContent = state.history.length;
}

async function loadSavedNotes() {
  try {
    const response = await fetch('/api/notes');
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Could not load saved notes.');
    state.history = data;
    updateHistoryCount();
  } catch (error) {
    console.error('Could not load saved notes from the database.', error);
    showToast('Could not load notes from the database.');
  }
}

async function saveNoteToDatabase(markdown, topic, noteId = null) {
  const response = await fetch(noteId ? `/api/notes/${noteId}` : '/api/notes', {
    method: noteId ? 'PUT' : 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ markdown, topic })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Could not save this note.');
  return data;
}

function formatCreatedAt(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function copyTextSafe(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('Copied lightweight note to clipboard!')).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Copied lightweight note to clipboard!');
  } catch (e) {
    showToast('Please use Edit Text to copy manually.');
  }
  document.body.removeChild(ta);
}

function switchView(viewName) {
  state.view = viewName;
  el.viewSetup.classList.toggle('hidden', viewName !== 'setup');
  el.viewActive.classList.toggle('hidden', viewName !== 'active');
  el.viewCompiled.classList.toggle('hidden', viewName !== 'compiled');

  const target = viewName === 'setup' ? el.viewSetup : viewName === 'active' ? el.viewActive : el.viewCompiled;
  target.classList.remove('view-animate');
  void target.offsetWidth;
  target.classList.add('view-animate');

  document.querySelectorAll('button[data-nav-view]').forEach(btn => {
    const active = btn.getAttribute('data-nav-view') === viewName;
    btn.classList.toggle('bg-slate-100', active);
    btn.classList.toggle('text-slate-900', active);
    btn.classList.toggle('text-slate-600', !active);
  });

  if (viewName === 'active' && !state.isRecording && state.blocks.length === 0 && el.liveBlocks) {
    el.liveBlocks.innerHTML = `
      <div class="p-8 rounded-2xl border-2 border-dashed border-slate-300 bg-white text-center space-y-3 view-animate">
        <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
          <i data-lucide="mic" class="w-6 h-6"></i>
        </div>
        <h3 class="text-base font-extrabold text-slate-900">Classroom is Ready</h3>
        <p class="text-sm text-slate-500 max-w-md mx-auto">Start your live microphone or run the classroom demo to see real-time speech cleaning and note capture.</p>
        <div class="flex flex-wrap justify-center gap-2 pt-2">
          <button type="button" onclick="startLecture()" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-extrabold">Start Live Mic</button>
          <button type="button" onclick="startDemoSimulator()" class="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-extrabold">Run Classroom Demo</button>
        </div>
      </div>`;
    if (window.lucide) window.lucide.createIcons();
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDictionaryPreview() {
  const dict = SUBJECT_DICTIONARIES[state.subject];
  el.dictBadge.textContent = `${dict.label} • Class ${state.grade}`;
  el.dictTermsPreview.innerHTML = dict.terms.map(t =>
    `<span class="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800">${t}</span>`
  ).join('');
}

// ==================== WISPR FLOW CLEANING ENGINE ====================
function cleanClassroomSpeech(rawText) {
  const clutterPatterns = [
    /(keep quiet|silence everyone|stop talking|eyes on the board|open your (?:ncert )?textbook to page \d+|sit down|back benchers|last bench|bell bajne wali hai|homework note karo|samjhe na\??|simple, right\??|matlab|ek example solve karte hain|uh+|um+|basically)/gi
  ];
  let stripped = [];
  let cleaned = rawText;

  clutterPatterns.forEach(regex => {
    const matches = cleaned.match(regex);
    if (matches) stripped.push(...matches);
    cleaned = cleaned.replace(regex, '');
  });

  // Apply Subject-Specific Domain Constraint Layer
  const dict = SUBJECT_DICTIONARIES[state.subject];
  if (dict && dict.mishearings) {
    dict.mishearings.forEach(rule => {
      cleaned = cleaned.replace(rule.wrong, rule.right);
    });
  }

  cleaned = cleaned.replace(/\s{2,}/g, ' ').replace(/^[,\s.!?]+/, '').trim();
  if (!cleaned) cleaned = rawText;

  // Categorize section
  let section = 'Concept Explanation';
  if (/homework|exercise|page \d+|गृहकार्य|ಗೃಹಪಾಠ/i.test(rawText)) section = 'Homework Assignment';
  else if (/=|formula|v ∝ i|discriminant|equation/i.test(rawText)) section = 'Formula / Worked Step';
  else if (/law|definition|means|अर्थ|ಸಂಧಿ/i.test(rawText)) section = 'Key Definition';

  return { raw: rawText, clean: cleaned, clutter: stripped, section };
}


// ==================== LIVE LECTURE FLOW ====================
function addLectureBlock(block) {
  state.blocks.push(block);
  renderLiveBlocks();
  const md = buildMarkdownFromBlocks();
  el.headerKb.textContent = `${getByteSizeKB(md)} KB`;
}

function renderLiveBlocks() {
  if (state.blocks.length === 0) {
    el.liveBlocksContainer.innerHTML = `<div class="text-center py-8 text-slate-400 text-sm">Listening for teacher's explanation...</div>`;
    return;
  }

  el.liveBlocksContainer.innerHTML = state.blocks.map((b, idx) => {
    const clutterHtml = (state.showClutter && b.clutter && b.clutter.length > 0)
      ? `<div class="mt-2 pt-2 border-t border-slate-100 text-xs text-slate-400">
           <span class="font-bold text-rose-500">Stripped clutter:</span>
           ${b.clutter.map(c => `<span class="line-through mr-1.5">"${c}"</span>`).join('')}
         </div>`
      : '';

    return `
      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">${b.section}</span>
          <span class="text-[11px] font-mono text-slate-400">#${idx + 1}</span>
        </div>
        <p class="text-sm text-slate-800 whitespace-pre-line font-medium leading-relaxed">${b.clean}</p>
        ${clutterHtml}
      </div>
    `;
  }).join('');

  el.liveBlocksContainer.scrollTop = el.liveBlocksContainer.scrollHeight;
}

function startDemoSimulator() {
  state.inputMode = 'sim';
  el.micSourceText.textContent = 'Classroom Simulator';
  el.btnToggleSim.textContent = 'Use Live Mic';
  el.speechErrorBanner.classList.add('hidden');
  el.interimBox.classList.add('hidden');
  if (state.recognition) {
    try { state.recognition.stop(); } catch (e) {}
    state.recognition = null;
  }

  clearInterval(simInterval);
  const script = LECTURE_SCRIPTS[state.subject] || LECTURE_SCRIPTS.physics;
  if (state.simIndex < script.length) {
    addLectureBlock(script[state.simIndex++]);
  }
  simInterval = setInterval(() => {
    if (!state.isRecording || state.isPaused || state.inputMode !== 'sim') return;
    if (state.simIndex < script.length) {
      addLectureBlock(script[state.simIndex++]);
    }
  }, 2800);
}

function switchToLiveMic() {
  state.inputMode = 'mic';
  clearInterval(simInterval);
  el.micSourceText.textContent = 'Live Mic (Connecting...)';
  el.btnToggleSim.textContent = 'Run Demo';
  startSpeechRecognitionSync();
  initMicWaveform();
}

function startLecture() {
  state.subject = el.selectSubject.value;
  state.grade = el.selectGrade.value;
  state.language = el.selectLanguage.value;
  state.topic = el.inputTopic.value.trim() || `${SUBJECT_DICTIONARIES[state.subject].label} Lesson`;
  state.currentNoteId = null;
  state.isRecording = true;
  state.isPaused = false;
  state.inputMode = 'mic';
  state.elapsedSeconds = 0;
  state.blocks = [];
  state.simIndex = 0;
  state.noiseAlertActive = false;
  quietCounter = 0;

  el.noiseBanner.classList.add('hidden');
  el.bellBanner.classList.add('hidden');
  el.speechErrorBanner.classList.add('hidden');
  el.interimBox.classList.add('hidden');
  el.headerPayloadPill.classList.remove('hidden');
  el.statusLabel.textContent = 'Class in session — listening...';
  el.micSourceText.textContent = 'Live Mic (Listening...)';
  el.btnToggleSim.textContent = 'Run Demo';
  el.btnPauseResume.textContent = 'Pause';
  el.recordingTimer.textContent = '00:00';

  switchView('active');
  renderLiveBlocks();

  // Start SpeechRecognition synchronously on user tap, then initialize mic waveform
  startSpeechRecognitionSync();
  initMicWaveform().then(() => drawWaveform());

  clearInterval(timerInterval);
  clearInterval(simInterval);
  timerInterval = setInterval(() => {
    if (!state.isPaused && state.isRecording) {
      state.elapsedSeconds++;
      const mins = String(Math.floor(state.elapsedSeconds / 60)).padStart(2, '0');
      const secs = String(state.elapsedSeconds % 60).padStart(2, '0');
      el.recordingTimer.textContent = `${mins}:${secs}`;

      const script = LECTURE_SCRIPTS[state.subject] || LECTURE_SCRIPTS.physics;
      if (state.autoDetect && state.inputMode === 'sim' && state.simIndex >= script.length) {
        quietCounter++;
        if (quietCounter === 5) {
          el.bellBanner.classList.remove('hidden');
        }
      }
    }
  }, 1000);
}

function buildMarkdownFromBlocks() {
  const dict = SUBJECT_DICTIONARIES[state.subject];
  const dateStr = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const lines = [
    `# ${dict.label} (Class ${state.grade}) — ${state.topic}`,
    `Date: ${dateStr} | Language Mode: ${el.selectLanguage.options[el.selectLanguage.selectedIndex].text}`,
    ''
  ];

  if (state.blocks.length === 0) {
    lines.push('## Summary', 'No lecture blocks captured yet.');
  } else {
    state.blocks.forEach(b => {
      lines.push(`## ${b.section}`, b.clean, '');
    });
  }
  return lines.join('\n').trim();
}

async function endAndCompileLecture() {
  state.isRecording = false;
  clearInterval(timerInterval);
  clearInterval(simInterval);
  stopAudioAndSpeech();

  if (state.blocks.length === 0) {
    const script = LECTURE_SCRIPTS[state.subject] || LECTURE_SCRIPTS.physics;
    state.blocks.push(script[0]);
  }

  state.compiledMarkdown = buildMarkdownFromBlocks();
  renderCompiledNote();
  switchView('compiled');
  try {
    const saved = await saveNoteToDatabase(state.compiledMarkdown, state.topic);
    state.currentNoteId = saved.id;
    state.history.unshift(saved);
    updateHistoryCount();
    showToast('Note saved to the database.');
  } catch (error) {
    console.error('Could not save lecture note.', error);
    showToast(error.message || 'Could not save the note.');
  }
}
// ==================== COMPILED NOTE RENDERING & 1-TAP TERM FIX ====================
function renderCompiledNote() {
  const md = state.compiledMarkdown;
  const kb = getByteSizeKB(md);
  el.compiledSizeKb.textContent = `${kb} KB`;
  el.headerKb.textContent = `${kb} KB`;

  const dict = SUBJECT_DICTIONARIES[state.subject];
  const highlightTerms = dict ? dict.terms : [];

  const htmlLines = md.split('\n').map(line => {
    let escaped = line
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Highlight key domain terms for 1-tap verification
    highlightTerms.forEach(term => {
      const base = term.split(' (')[0];
      if (base.length > 3 && escaped.includes(base) && !escaped.startsWith('#')) {
        escaped = escaped.replace(base, `<button type="button" class="term-chip" data-term="${base}">${base}</button>`);
      }
    });

    if (escaped.startsWith('# ')) {
      return `<h2 class="text-lg sm:text-xl font-extrabold text-slate-900">${escaped.slice(2)}</h2>`;
    }
    if (escaped.startsWith('## ')) {
      return `<h3 class="text-sm sm:text-base font-extrabold uppercase tracking-wide text-indigo-700 pt-2">${escaped.slice(3)}</h3>`;
    }
    if (escaped.startsWith('• ') || escaped.startsWith('- ')) {
      return `<div class="flex items-start gap-2 pl-1"><span class="text-emerald-600 font-bold">•</span><span>${escaped.slice(2)}</span></div>`;
    }
    if (escaped.trim() === '') {
      return `<div class="h-1"></div>`;
    }
    if (escaped.startsWith('Date:')) {
      return `<p class="text-xs font-semibold text-slate-500">${escaped}</p>`;
    }
    return `<p class="text-slate-800">${escaped}</p>`;
  });

  el.compiledNoteRender.innerHTML = htmlLines.join('');

  // Attach 1-tap term correction listeners
  el.compiledNoteRender.querySelectorAll('.term-chip').forEach(btn => {
    btn.addEventListener('click', () => openTermModal(btn.getAttribute('data-term')));
  });
}

function openTermModal(currentTerm) {
  el.termModalCurrent.textContent = currentTerm;
  const dict = SUBJECT_DICTIONARIES[state.subject];
  let candidates = [currentTerm];
  if (dict && dict.mishearings) {
    dict.mishearings.forEach(m => {
      if (m.right.includes(currentTerm) || m.alts.includes(currentTerm)) {
        candidates = m.alts;
      }
    });
  }
  if (candidates.length === 1) {
    candidates = [currentTerm, ...dict.terms.slice(0, 3).filter(t => !t.includes(currentTerm))];
  }

  el.termOptionsList.innerHTML = candidates.map(c => `
    <button type="button" class="w-full text-left px-4 py-3 rounded-xl border-2 ${c === currentTerm ? 'border-emerald-600 bg-emerald-50 font-extrabold text-emerald-900' : 'border-slate-200 hover:border-slate-400 font-semibold text-slate-800'} text-sm flex items-center justify-between" data-replace="${c}">
      <span>${c}</span>
      ${c === currentTerm ? '<span class="text-xs text-emerald-700">Selected</span>' : '<span class="text-xs text-slate-400">Tap to swap</span>'}
    </button>
  `).join('');

  el.termOptionsList.querySelectorAll('button').forEach(b => {
    b.addEventListener('click', () => {
      const replacement = b.getAttribute('data-replace');
      if (replacement !== currentTerm) {
        state.compiledMarkdown = state.compiledMarkdown.split(currentTerm).join(replacement);
        renderCompiledNote();
        showToast(`Updated to "${replacement}"`);
      }
      el.modalTermFix.classList.add('hidden');
    });
  });

  el.modalTermFix.classList.remove('hidden');
}

// ==================== EVENT LISTENERS ====================
el.selectSubject.addEventListener('change', () => {
  state.subject = el.selectSubject.value;
  const defaultTopics = {
    physics: "Electricity: Ohm's Law & Resistance",
    math: "Quadratic Equations & Discriminant",
    biology: "Life Processes: Photosynthesis",
    kannada: "ಕನ್ನಡ ವ್ಯಾಕರಣ — ಸಂಧಿ ಪ್ರಕರಣ",
    hindi: "कबीर के दोहे — भावार्थ"
  };
  el.inputTopic.value = defaultTopics[state.subject] || '';
  document.querySelectorAll('button[data-nav-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchView(btn.getAttribute('data-nav-view'));
    });
  });

  renderDictionaryPreview();
});

el.selectGrade.addEventListener('change', () => {
  state.grade = el.selectGrade.value;
  document.querySelectorAll('button[data-nav-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchView(btn.getAttribute('data-nav-view'));
    });
  });

  renderDictionaryPreview();
});

el.toggleAutodetect.addEventListener('click', () => {
  state.autoDetect = !state.autoDetect;
  el.toggleAutodetect.setAttribute('aria-checked', String(state.autoDetect));
  el.toggleAutodetect.classList.toggle('bg-emerald-600', state.autoDetect);
  el.toggleAutodetect.classList.toggle('bg-slate-300', !state.autoDetect);
  const knob = el.toggleAutodetect.querySelector('span');
  knob.classList.toggle('translate-x-6', state.autoDetect);
  knob.classList.toggle('translate-x-0', !state.autoDetect);
});

el.btnStartLecture.addEventListener('click', startLecture);
el.btnEndShare.addEventListener('click', endAndCompileLecture);
el.btnBellEnd.addEventListener('click', endAndCompileLecture);

el.btnPauseResume.addEventListener('click', () => {
  state.isPaused = !state.isPaused;
  el.btnPauseResume.textContent = state.isPaused ? 'Resume' : 'Pause';
  el.statusLabel.textContent = state.isPaused ? 'Lecture paused' : 'Class in session — listening...';
  if (state.inputMode === 'mic') {
    if (state.isPaused && state.recognition) {
      try { state.recognition.stop(); } catch (e) {}
    } else if (!state.isPaused) {
      startSpeechRecognitionSync();
    }
  }
});

el.btnToggleSim.addEventListener('click', () => {
  if (state.inputMode === 'mic') startDemoSimulator();
  else switchToLiveMic();
});

el.btnFallbackDemo.addEventListener('click', startDemoSimulator);

el.btnSimNoise.addEventListener('click', () => {
  state.noiseAlertActive = !state.noiseAlertActive;
  el.noiseBanner.classList.toggle('hidden', !state.noiseAlertActive);
});

el.btnDismissNoise.addEventListener('click', () => {
  state.noiseAlertActive = false;
  el.noiseBanner.classList.add('hidden');
});

el.btnToggleClutter.addEventListener('click', () => {
  state.showClutter = !state.showClutter;
  el.btnToggleClutter.textContent = state.showClutter ? 'Hide Stripped Clutter' : 'Show Stripped Clutter';
  renderLiveBlocks();
});

el.formInjectLine.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = el.inputCustomSpeech.value.trim();
  if (!val) return;
  const processed = cleanClassroomSpeech(val);
  addLectureBlock(processed);
  el.inputCustomSpeech.value = '';
});


el.btnOpenEditModal.addEventListener('click', () => {
  el.textareaEditNote.value = state.compiledMarkdown;
  el.textareaEditNote.dataset.noteId = state.currentNoteId || '';
  el.editModalKb.textContent = `${getByteSizeKB(state.compiledMarkdown)} KB / 30 KB`;
  el.modalEditNote.classList.remove('hidden');
});

el.textareaEditNote.addEventListener('input', () => {
  el.editModalKb.textContent = `${getByteSizeKB(el.textareaEditNote.value)} KB / 30 KB`;
});

el.btnSaveEdit.addEventListener('click', async () => {
  const markdown = el.textareaEditNote.value;
  const noteId = Number(el.textareaEditNote.dataset.noteId) || null;
  try {
    const saved = await saveNoteToDatabase(markdown, state.topic, noteId);
    state.compiledMarkdown = saved.markdown;
    state.currentNoteId = saved.id;
    const existingIndex = state.history.findIndex(item => item.id === saved.id);
    if (existingIndex >= 0) state.history[existingIndex] = saved;
    else state.history.unshift(saved);
    updateHistoryCount();
    renderCompiledNote();
    el.modalEditNote.classList.add('hidden');
    showToast('Study note saved to the database.');
  } catch (error) {
    console.error('Could not save edited note.', error);
    showToast(error.message || 'Could not save the edited note.');
  }
});
el.btnCloseEditModal.addEventListener('click', () => el.modalEditNote.classList.add('hidden'));
el.btnCancelEdit.addEventListener('click', () => el.modalEditNote.classList.add('hidden'));
el.btnCloseTermModal.addEventListener('click', () => el.modalTermFix.classList.add('hidden'));

el.btnNewLecture.addEventListener('click', () => {
  state.currentNoteId = null;
  switchView('setup');
});

// Database-backed saved notes drawer.
function renderSavedNotes() {
  updateHistoryCount();
  if (state.history.length === 0) {
    el.historyList.innerHTML = '<p class="py-8 text-center text-sm text-slate-500">No saved notes yet. Finish a lecture to add one here.</p>';
    return;
  }

  el.historyList.innerHTML = `
    <div class="overflow-x-auto">
      <table class="w-full text-left text-xs sm:text-sm">
        <thead class="sticky top-0 bg-slate-100 text-slate-700">
          <tr><th class="p-2">S. No.</th><th class="p-2">Date Created</th><th class="p-2">Size</th><th class="p-2">Stored path</th><th class="p-2">Topic</th><th class="p-2">Open</th></tr>
        </thead>
        <tbody>${state.history.map(item => `
          <tr class="border-t border-slate-200">
            <td class="p-2">${item.id}</td>
            <td class="p-2 whitespace-nowrap">${escapeHtml(formatCreatedAt(item.date_created))}</td>
            <td class="p-2 whitespace-nowrap">${Number(item.size_kb).toFixed(2)} KB</td>
            <td class="p-2 font-mono text-[10px]">${escapeHtml(item.stored_path)}</td>
            <td class="p-2">${escapeHtml(item.topic)}</td>
            <td class="p-2"><button type="button" data-hist-id="${item.id}" class="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold">Open</button></td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;

  el.historyList.querySelectorAll('button[data-hist-id]').forEach(button => {
    button.addEventListener('click', async () => {
      const noteId = Number(button.getAttribute('data-hist-id'));
      button.disabled = true;
      try {
        const response = await fetch(`/api/notes/${noteId}`);
        const saved = await response.json();
        if (!response.ok) throw new Error(saved.error || 'Could not load this note.');
        state.currentNoteId = saved.id;
        state.topic = saved.topic;
        el.inputTopic.value = saved.topic;
        state.compiledMarkdown = saved.markdown;
        el.textareaEditNote.dataset.noteId = saved.id;
        renderCompiledNote();
        el.modalHistory.classList.add('hidden');
        switchView('compiled');
      } catch (error) {
        console.error('Could not open saved note.', error);
        showToast(error.message || 'Could not open the saved note.');
      } finally {
        button.disabled = false;
      }
    });
  });
}

el.btnSavedNotes.addEventListener('click', () => {
  renderSavedNotes();
  el.modalHistory.classList.remove('hidden');
});
el.btnCloseHistory.addEventListener('click', () => el.modalHistory.classList.add('hidden'));


// ==================== INITIALIZE ====================
window.addEventListener('DOMContentLoaded', () => {
  loadSavedNotes();
  document.querySelectorAll('button[data-nav-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      switchView(btn.getAttribute('data-nav-view'));
    });
  });

  renderDictionaryPreview();
  initSharingListeners();
  initAiAssistListeners();
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
