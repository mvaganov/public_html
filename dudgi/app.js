// Global to prevent garbage collection of utterances on mobile
window.speechUtterances = [];
let backgroundAudio = null;
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

const CORS_PROXIES = [
    url => `https://corsproxy.io/?${encodeURIComponent(url)}`,
    url => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
    url => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`
];

async function fetchAudioBlob(url) {
    for (const proxy of CORS_PROXIES) {
        try {
            const res = await fetch(proxy(url));
            if (res.ok) {
                const blob = await res.blob();
                if (blob.size > 0) return blob;
            }
        } catch (e) {
            console.warn('Proxy failed:', proxy(url));
        }
    }
    throw new Error('All proxies failed');
}

function unlockAudioContext() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    const buffer = audioCtx.createBuffer(1, 1, 22050);
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.connect(audioCtx.destination);
    source.start(0);
}

async function downloadCloudAudio(text, lang, filename) {
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&q=${encodeURIComponent(text)}`;
    try {
        const blob = await fetchAudioBlob(url);
        const a = document.createElement('a');
        const objectUrl = URL.createObjectURL(blob);
        a.href = objectUrl;
        a.download = filename;
        a.click();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch(e) {
        console.error(e);
        alert("Failed to download audio. All CORS proxies are currently down.");
    }
}

function updateCloudTtsUI() {
    if (state.settings.useCloudTTS) {
        els.cloudTtsIcon.setAttribute('data-lucide', 'cloud');
        els.cloudTtsToggleBtn.classList.add('active-icon');
    } else {
        els.cloudTtsIcon.setAttribute('data-lucide', 'cloud-off');
        els.cloudTtsToggleBtn.classList.remove('active-icon');
    }
    lucide.createIcons();
}

async function speakTextCloud(text, langType) {
    const lang = langType === 'ko' ? 'ko' : 'en';
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&q=${encodeURIComponent(text)}`;
    
    try {
        const blob = await fetchAudioBlob(url);
        const arrayBuffer = await blob.arrayBuffer();
        const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
        
        return new Promise((resolve) => {
            const source = audioCtx.createBufferSource();
            source.buffer = audioBuffer;
            source.playbackRate.value = state.settings.rate || 1.0;
            source.connect(audioCtx.destination);
            source.onended = () => resolve(true);
            source.start(0);
        });
    } catch(e) {
        console.error("Cloud TTS Playback Error:", e);
        return false;
    }
}

function createSilentAudio(time) {
  const sampleRate = 44100;
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = numChannels * bitsPerSample / 8;
  const byteRate = sampleRate * blockAlign;
  const dataSize = time * byteRate;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeString = (offset, string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeString(36, 'data');
  view.setUint32(40, dataSize, true);

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

function initBackgroundAudio() {
  if (!backgroundAudio) {
    backgroundAudio = new Audio(createSilentAudio(10)); 
    backgroundAudio.loop = true;
  }
}

function startBackgroundKeepAlive() {
  initBackgroundAudio();
  if (backgroundAudio.paused) {
    backgroundAudio.play().catch(e => console.error('Background audio blocked:', e));
  }
  unlockAudioContext();
  if ('mediaSession' in navigator) {
    navigator.mediaSession.playbackState = 'playing';
  }
}

function stopBackgroundKeepAlive() {
  if (backgroundAudio && !backgroundAudio.paused) {
    backgroundAudio.pause();
  }
  if ('mediaSession' in navigator) {
    navigator.mediaSession.playbackState = 'paused';
  }
}

// Data Parsing
const vocabulary = {};
const wordsByCategory = {};

if (typeof vocabData !== 'undefined') {
  vocabData.forEach(item => {
    const word = item[0];
    const categories = item[1] || [];
    const entry = {
      type: categories[0] || "noun",
      categories: categories,
      translation: item[2],
      similar_sounding: item[3] || [],
      conjugations: item[4] ? {
        formal_present: item[4][0],
        informal_present: item[4][1],
        formal_past: item[4][2],
        informal_past: item[4][3],
        formal_future: item[4][4],
        informal_future: item[4][5]
      } : null
    };
    vocabulary[word] = entry;

    categories.forEach(cat => {
      if (!wordsByCategory[cat]) wordsByCategory[cat] = [];
      wordsByCategory[cat].push(word);
    });
  });
}

// Particle Resolver
function hasBatchim(word) {
  if (!word) return false;
  const lastChar = word.charCodeAt(word.length - 1);
  if (lastChar < 0xAC00 || lastChar > 0xD7A3) return false;
  return (lastChar - 0xAC00) % 28 > 0;
}

function resolveParticle(word, particleToken) {
  const batchim = hasBatchim(word);
  switch (particleToken) {
    case "은/는": return batchim ? "은" : "는";
    case "을/를": return batchim ? "을" : "를";
    case "이/가": return batchim ? "이" : "가";
    case "과/와": return batchim ? "과" : "와";
    default: return particleToken;
  }
}

// Application State
const state = {
  voices: [],
  settings: {
    quizType: 'english',
    rate: 1.0,
    koVoiceURI: '',
    enVoiceURI: '',
    useCloudTTS: false,
    tensePresent: true,
    tensePast: true,
    tenseFuture: true,
    formalityInformal: true,
    formalityFormal: true,
    batchSize: 5,
    disabledVocab: [],
    disabledTemplates: []
  },
  stats: {
    correct: 0,
    wrong: 0
  },
  currentTestSentence: null,
  batchPlayActive: false,
  batchPlayPaused: false,
  batchCurrentIndex: 0
};

// DOM Elements
const els = {
  tabs: document.querySelectorAll('.tab-btn'),
  modes: document.querySelectorAll('.mode-section'),
  
  // Settings
  cloudTtsToggleBtn: document.getElementById('cloud-tts-toggle-btn'),
  cloudTtsIcon: document.getElementById('cloud-tts-icon'),
  settingCloudTts: document.getElementById('setting-cloud-tts'),
  saveAudioBtn: document.getElementById('save-audio-btn'),
  settingsToggle: document.getElementById('settings-toggle'),
  settingsClose: document.getElementById('settings-close'),
  settingsPanel: document.getElementById('settings-panel'),
  koVoiceSelect: document.getElementById('setting-ko-voice'),
  enVoiceSelect: document.getElementById('setting-en-voice'),
  rateInput: document.getElementById('setting-rate'),
  rateValue: document.getElementById('rate-value'),
  quizTypeSelect: document.getElementById('setting-quiz-type'),
  settingPresent: document.getElementById('setting-present'),
  settingPast: document.getElementById('setting-past'),
  settingFuture: document.getElementById('setting-future'),
  settingInformal: document.getElementById('setting-informal'),
  settingFormal: document.getElementById('setting-formal'),
  settingBatchSize: document.getElementById('setting-batch-size'),
  
  // Listening Mode
  playListenBtn: document.getElementById('play-listen-btn'),
  autoPlayBtn: document.getElementById('auto-play-btn'),
  pauseBatchBtn: document.getElementById('pause-batch-btn'),
  autoPlayText: document.getElementById('auto-play-text'),
  pauseBatchText: document.getElementById('pause-batch-text'),
  listenText: document.getElementById('listen-text'),
  listenTranslation: document.getElementById('listen-translation'),
  listenStatus: document.getElementById('listen-status'),
  
  // Test Mode
  scoreCorrect: document.getElementById('score-correct'),
  scoreWrong: document.getElementById('score-wrong'),
  testNextBtn: document.getElementById('test-next-btn'),
  testRepeatBtn: document.getElementById('test-repeat-btn'),
  quizOptions: document.getElementById('quiz-options'),
  testWrittenReveal: document.getElementById('test-written-reveal'),
  testTranslationReveal: document.getElementById('test-translation-reveal'),
  listenDetails: document.getElementById('listen-details'),
  testDetails: document.getElementById('test-details'),
  disabledItemsContainer: document.getElementById('disabled-items-container')
};

// --- Persistence ---
function saveSettings() {
  localStorage.setItem('dudgi_settings', JSON.stringify(state.settings));
}

function loadSettings() {
  const saved = localStorage.getItem('dudgi_settings');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state.settings = { ...state.settings, ...parsed };
      if (!state.settings.disabledVocab) state.settings.disabledVocab = [];
      if (!state.settings.disabledTemplates) state.settings.disabledTemplates = [];
    } catch (e) {
      console.error('Failed to parse settings');
    }
  }
  
  if (els.settingCloudTts) els.settingCloudTts.checked = state.settings.useCloudTTS;
  updateCloudTtsUI();

  if (els.quizTypeSelect) els.quizTypeSelect.value = state.settings.quizType;
  if (els.rateInput) els.rateInput.value = state.settings.rate;
  if (els.rateValue) els.rateValue.textContent = state.settings.rate.toFixed(1);
  if (els.settingPresent) els.settingPresent.checked = state.settings.tensePresent;
  if (els.settingPast) els.settingPast.checked = state.settings.tensePast;
  if (els.settingFuture) els.settingFuture.checked = state.settings.tenseFuture;
  if (els.settingInformal) els.settingInformal.checked = state.settings.formalityInformal;
  if (els.settingFormal) els.settingFormal.checked = state.settings.formalityFormal;
  if (els.settingBatchSize) els.settingBatchSize.value = state.settings.batchSize;
  
  renderDisabledSettings();
}

// --- Initialization ---
function init() {
  loadSettings();
  bindEvents();
  loadVoices();
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
  }
}

function bindEvents() {
  // Tabs
  els.tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.target));
  });

  // Settings
  els.settingsToggle.addEventListener('click', () => els.settingsPanel.classList.remove('hidden'));
  els.settingsClose.addEventListener('click', () => els.settingsPanel.classList.add('hidden'));
  
  if (els.cloudTtsToggleBtn) {
      els.cloudTtsToggleBtn.addEventListener('click', () => {
          state.settings.useCloudTTS = !state.settings.useCloudTTS;
          if (els.settingCloudTts) els.settingCloudTts.checked = state.settings.useCloudTTS;
          saveSettings();
          updateCloudTtsUI();
      });
  }
  
  if (els.settingCloudTts) {
      els.settingCloudTts.addEventListener('change', (e) => {
          state.settings.useCloudTTS = e.target.checked;
          saveSettings();
          updateCloudTtsUI();
      });
  }

  els.rateInput.addEventListener('input', (e) => {
    state.settings.rate = parseFloat(e.target.value);
    els.rateValue.textContent = state.settings.rate.toFixed(1);
    saveSettings();
  });
  els.quizTypeSelect.addEventListener('change', (e) => { state.settings.quizType = e.target.value; saveSettings(); });
  els.koVoiceSelect.addEventListener('change', (e) => { state.settings.koVoiceURI = e.target.value; saveSettings(); });
  els.enVoiceSelect.addEventListener('change', (e) => { state.settings.enVoiceURI = e.target.value; saveSettings(); });

  els.settingPresent.addEventListener('change', (e) => { state.settings.tensePresent = e.target.checked; saveSettings(); });
  els.settingPast.addEventListener('change', (e) => { state.settings.tensePast = e.target.checked; saveSettings(); });
  els.settingFuture.addEventListener('change', (e) => { state.settings.tenseFuture = e.target.checked; saveSettings(); });
  els.settingInformal.addEventListener('change', (e) => { state.settings.formalityInformal = e.target.checked; saveSettings(); });
  els.settingFormal.addEventListener('change', (e) => { state.settings.formalityFormal = e.target.checked; saveSettings(); });
  els.settingBatchSize.addEventListener('input', (e) => {
    state.settings.batchSize = parseInt(e.target.value) || 1;
    saveSettings();
    if (!state.batchPlayActive) {
      els.autoPlayBtn.innerHTML = `<i data-lucide="list-video"></i> <span id="auto-play-text">Auto-Play Batch (${state.settings.batchSize})</span>`;
      lucide.createIcons();
    }
  });

  // Listening Mode
  els.playListenBtn.addEventListener('click', () => playListeningSequence());
  els.autoPlayBtn.addEventListener('click', () => startBatchPlay());
  els.pauseBatchBtn.addEventListener('click', () => togglePauseBatch());

  // Test Mode
  els.testNextBtn.addEventListener('click', generateTestQuestion);
  els.testRepeatBtn.addEventListener('click', () => {
    if (state.currentTestSentence) {
      speakText(state.currentTestSentence.korean, 'ko', false); // Fire and forget
    }
  });
}

function switchTab(targetId) {
  els.tabs.forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-target="${targetId}"]`).classList.add('active');
  
  els.modes.forEach(m => m.classList.add('hidden'));
  document.getElementById(targetId).classList.remove('active', 'hidden');
  
  // Reset states
  state.batchPlayActive = false;
  state.batchPlayPaused = false;
  stopBackgroundKeepAlive();
  speechSynthesis.cancel();
  
  if (els.listenDetails) els.listenDetails.classList.add('hidden');
  if (els.testDetails) els.testDetails.classList.add('hidden');
  
  els.autoPlayBtn.innerHTML = `<i data-lucide="list-video"></i> <span id="auto-play-text">Auto-Play Batch (${state.settings.batchSize})</span>`;
  lucide.createIcons();
  els.autoPlayBtn.classList.remove('pulse-hover');
  els.pauseBatchBtn.classList.add('hidden');
  els.playListenBtn.disabled = false;
}

function loadVoices() {
  state.voices = speechSynthesis.getVoices();
  if (state.voices.length === 0) return;

  els.koVoiceSelect.innerHTML = '';
  els.enVoiceSelect.innerHTML = '';

  let hasKo = false;
  let hasEn = false;

  state.voices.forEach(voice => {
    const option = document.createElement('option');
    option.textContent = `${voice.name} (${voice.lang})`;
    option.value = voice.voiceURI;

    if (voice.lang.startsWith('ko')) {
      els.koVoiceSelect.appendChild(option.cloneNode(true));
      hasKo = true;
    } else if (voice.lang.startsWith('en')) {
      els.enVoiceSelect.appendChild(option.cloneNode(true));
      hasEn = true;
    }
  });

  if (hasKo && !state.settings.koVoiceURI) {
    state.settings.koVoiceURI = els.koVoiceSelect.options[0].value;
  }
  if (hasEn && !state.settings.enVoiceURI) {
    state.settings.enVoiceURI = els.enVoiceSelect.options[0].value;
  }

  els.koVoiceSelect.value = state.settings.koVoiceURI;
  els.enVoiceSelect.value = state.settings.enVoiceURI;
}

// --- Sentence Generation Engine ---
function getRandomItem(arr) {
  if (!arr || arr.length === 0) return "";
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildSentence() {
  let availableSentences = sentences.filter(s => {
    if (state.settings.disabledTemplates.includes(s.id)) return false;
    let hasDisabledVerb = false;
    for (let verb of state.settings.disabledVocab) {
      if (s.template.includes(`{verb:${verb}}`)) {
        hasDisabledVerb = true;
        break;
      }
    }
    return !hasDisabledVerb;
  });
  if (availableSentences.length === 0) availableSentences = sentences; // fallback
  const sentenceData = getRandomItem(availableSentences);

  
  let availableTenses = [];
  if (state.settings.tensePresent) availableTenses.push('present');
  if (state.settings.tensePast) availableTenses.push('past');
  if (state.settings.tenseFuture) availableTenses.push('future');
  if (availableTenses.length === 0) availableTenses = ['present', 'past', 'future'];
  const tense = getRandomItem(availableTenses);
  
  let availableFormalities = [];
  if (state.settings.formalityInformal) availableFormalities.push('informal');
  if (state.settings.formalityFormal) availableFormalities.push('formal');
  if (availableFormalities.length === 0) availableFormalities = ['informal', 'formal'];
  const formality = getRandomItem(availableFormalities);

  let koreanStr = sentenceData.template;
  let englishStr = sentenceData.translations[tense];
  
  const regex = /\{(noun|verb|particle|cat|word)(?:\:([^:\}]+))(?:\:([^\}]+))?\}/g;
  let lastWord = "";
  let replacements = {};
  let usedVocab = [];

  koreanStr = koreanStr.replace(regex, (match, type, val, id) => {
    let chosenWord = "";
    
    if (type === 'cat') {
      const words = wordsByCategory[val];
      if (words && words.length > 0) {
        let availableWords = words.filter(w => !state.settings.disabledVocab.includes(w));
        if (availableWords.length === 0) availableWords = words;
        chosenWord = getRandomItem(availableWords);
        
        if (!usedVocab.some(v => v.word === chosenWord)) {
          usedVocab.push({ word: chosenWord, trans: vocabulary[chosenWord].translation, type: 'vocab' });
        }
        
        if (id) replacements[id] = vocabulary[chosenWord].translation;
      } else {
        chosenWord = val;
      }
      lastWord = chosenWord;
      return chosenWord;
    } else if (type === 'particle') {
      return resolveParticle(lastWord, val);
    } else if (type === 'verb') {
      const verbData = vocabulary[val];
      if (!usedVocab.some(v => v.word === val)) {
        usedVocab.push({ word: val, trans: verbData ? verbData.translation : val, type: 'vocab' });
      }
      if (verbData && verbData.conjugations) {
        chosenWord = verbData.conjugations[`${formality}_${tense}`] || val;
        lastWord = val;
        return chosenWord;
      }
      lastWord = val;
      return val;
    } else {
      lastWord = val;
      return val;
    }
  });

  // Replace English translation tokens if they exist
  for (const [id, trans] of Object.entries(replacements)) {
    englishStr = englishStr.replace(new RegExp(`\\{${id}\\}`, 'g'), trans);
  }

  return {
    templateId: sentenceData.id,
    korean: koreanStr,
    english: englishStr,
    originalTemplate: sentenceData.template,
    replacements: replacements,
    usedVocab: usedVocab
  };
}

// --- UI Helpers ---
function toggleDisabledVocab(word) {
  if (state.settings.disabledVocab.includes(word)) {
    state.settings.disabledVocab = state.settings.disabledVocab.filter(w => w !== word);
  } else {
    state.settings.disabledVocab.push(word);
  }
  saveSettings();
  renderDisabledSettings();
}

function toggleDisabledTemplate(id) {
  if (state.settings.disabledTemplates.includes(id)) {
    state.settings.disabledTemplates = state.settings.disabledTemplates.filter(t => t !== id);
  } else {
    state.settings.disabledTemplates.push(id);
  }
  saveSettings();
  renderDisabledSettings();
}

function renderSentenceDetails(container, sentence) {
  container.innerHTML = '';
  
  // Pattern Button
  const patBtn = document.createElement('button');
  const isPatDisabled = state.settings.disabledTemplates.includes(sentence.templateId);
  patBtn.className = `chip-btn ${isPatDisabled ? 'disabled' : ''}`;
  patBtn.innerHTML = `<i data-lucide="layout-template"></i> Pattern #${sentence.templateId}`;
  patBtn.onclick = () => {
    toggleDisabledTemplate(sentence.templateId);
    patBtn.classList.toggle('disabled');
  };
  container.appendChild(patBtn);
  
  // Vocab Buttons
  sentence.usedVocab.forEach(v => {
    const vBtn = document.createElement('button');
    const isVocabDisabled = state.settings.disabledVocab.includes(v.word);
    vBtn.className = `chip-btn ${isVocabDisabled ? 'disabled' : ''}`;
    vBtn.innerHTML = `<i data-lucide="book-open"></i> ${v.word} (${v.trans})`;
    vBtn.onclick = () => {
      toggleDisabledVocab(v.word);
      vBtn.classList.toggle('disabled');
    };
    container.appendChild(vBtn);
  });
  
  lucide.createIcons();
  container.classList.remove('hidden');
}

function renderDisabledSettings() {
  if (!els.disabledItemsContainer) return;
  els.disabledItemsContainer.innerHTML = '';
  
  if (state.settings.disabledTemplates.length === 0 && state.settings.disabledVocab.length === 0) {
    els.disabledItemsContainer.innerHTML = '<span class="status-text">No items disabled</span>';
    return;
  }
  
  state.settings.disabledTemplates.forEach(id => {
    const btn = document.createElement('button');
    btn.className = 'chip-btn disabled';
    btn.innerHTML = `<i data-lucide="layout-template"></i> Pattern #${id} <i data-lucide="x"></i>`;
    btn.onclick = () => {
      toggleDisabledTemplate(id);
    };
    els.disabledItemsContainer.appendChild(btn);
  });
  
  state.settings.disabledVocab.forEach(word => {
    const btn = document.createElement('button');
    btn.className = 'chip-btn disabled';
    const trans = vocabulary[word] ? vocabulary[word].translation : '';
    btn.innerHTML = `<i data-lucide="book-open"></i> ${word} (${trans}) <i data-lucide="x"></i>`;
    btn.onclick = () => {
      toggleDisabledVocab(word);
    };
    els.disabledItemsContainer.appendChild(btn);
  });
  
  lucide.createIcons();
}

// --- Speech Synthesis Wrapper ---
function speakText(text, langType, awaitEnd = true) {
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configure voice
    const voiceURI = langType === 'ko' ? state.settings.koVoiceURI : state.settings.enVoiceURI;
    const voice = state.voices.find(v => v.voiceURI === voiceURI);
    if (voice) utterance.voice = voice;
    
    utterance.rate = state.settings.rate;
    if (langType === 'ko') utterance.lang = 'ko-KR';
    if (langType === 'en') utterance.lang = 'en-US';

    // Prevent GC
    window.speechUtterances.push(utterance);

    // Watchdog timeout for mobile Chrome
    let timeoutId = null;

    const cleanup = () => {
      if (timeoutId) clearTimeout(timeoutId);
      window.speechUtterances = window.speechUtterances.filter(u => u !== utterance);
      resolve();
    };

    utterance.onend = cleanup;
    utterance.onerror = (e) => {
      console.error('Speech error:', e);
      cleanup();
    };

    speechSynthesis.speak(utterance);

    if (!awaitEnd) {
      resolve();
    } else {
      // Fallback if onend never fires (approximate duration + 2s padding)
      const approxDuration = (text.length * 100) / state.settings.rate + 2000;
      timeoutId = setTimeout(cleanup, Math.max(approxDuration, 3000));
    }
  });
}

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// --- Listening Mode ---
async function playListeningSequence(isBatch = false) {
  if (isBatch && !state.batchPlayActive) return true;

  if (!isBatch) startBackgroundKeepAlive();

  const sentence = buildSentence();
  
  els.listenStatus.textContent = 'Speaking...';
  els.listenText.textContent = sentence.korean;
  els.listenTranslation.textContent = sentence.english;
  
  els.listenText.classList.remove('hidden');
  els.listenTranslation.classList.remove('hidden');
  renderSentenceDetails(els.listenDetails, sentence);

  // Disable buttons
  els.playListenBtn.disabled = true;
  if (!isBatch) els.autoPlayBtn.disabled = true;

  try {
    let playSuccessful = false;
    while (!playSuccessful && (!isBatch || state.batchPlayActive)) {
      if (isBatch && state.batchPlayPaused) {
        await wait(200);
        continue;
      }
      
      let interrupted = false;
      
      const safeSpeakTextAndDelay = async (text, lang, delayMs, onDelayStart) => {
        if (interrupted || (isBatch && !state.batchPlayActive)) return false;
        
        while (isBatch && state.batchPlayPaused && state.batchPlayActive) {
            await wait(100);
        }
        if (isBatch && !state.batchPlayActive) return false;

        if (state.settings.useCloudTTS) {
            await speakTextCloud(text, lang);
            if (delayMs > 0) {
                if (onDelayStart) onDelayStart();
                let elapsed = 0;
                while (elapsed < delayMs) {
                    if (isBatch && !state.batchPlayActive) return false;
                    if (isBatch && state.batchPlayPaused) {
                        await wait(100);
                        continue;
                    }
                    await wait(100);
                    elapsed += 100;
                }
            }
            return !interrupted;
        }

        return new Promise(resolve => {
             const voiceURI = lang === 'ko' ? state.settings.koVoiceURI : state.settings.enVoiceURI;
             const voice = state.voices.find(v => v.voiceURI === voiceURI);
             
             const u = new SpeechSynthesisUtterance(text);
             if (voice) u.voice = voice;
             u.rate = state.settings.rate;
             u.lang = lang === 'ko' ? 'ko-KR' : 'en-US';
             window.speechUtterances.push(u);

             let resolved = false;
             let uDelay = null;

             if (delayMs > 0) {
                 const count = Math.max(1, Math.floor(delayMs / 300));
                 uDelay = new SpeechSynthesisUtterance('a '.repeat(count));
                 uDelay.volume = 0;
                 uDelay.rate = 0.5;
                 if (voice) uDelay.voice = voice;
                 window.speechUtterances.push(uDelay);
                 
                 uDelay.onstart = () => {
                     if (onDelayStart) onDelayStart();
                 };
                 
                 uDelay.onend = () => {
                     if (resolved) return;
                     resolved = true;
                     window.speechUtterances = window.speechUtterances.filter(x => x !== u && x !== uDelay);
                     resolve(!interrupted);
                 };
                 uDelay.onerror = uDelay.onend;
                 
                 speechSynthesis.speak(u);
                 speechSynthesis.speak(uDelay);
             } else {
                 u.onend = () => {
                     if (resolved) return;
                     resolved = true;
                     window.speechUtterances = window.speechUtterances.filter(x => x !== u);
                     resolve(!interrupted);
                 };
                 u.onerror = u.onend;
                 speechSynthesis.speak(u);
             }
             
             // Watchdog timeout to prevent the promise from hanging if the engine drops the utterance
             const maxDuration = delayMs + (text.length * 100 / Math.max(0.1, state.settings.rate)) + 4000;
             setTimeout(() => {
                 if (!resolved) {
                     if (uDelay) uDelay.onend();
                     else u.onend();
                 }
             }, maxDuration);
        });
      };

      // Save Audio Button
      if (state.settings.useCloudTTS && !isBatch && els.saveAudioBtn) {
          els.saveAudioBtn.classList.remove('hidden');
          els.saveAudioBtn.onclick = () => {
              downloadCloudAudio(sentence.english, 'en', `english_${sentence.templateId}.mp3`);
              setTimeout(() => {
                  downloadCloudAudio(sentence.korean, 'ko', `korean_${sentence.templateId}.mp3`);
              }, 500);
          };
      } else if (els.saveAudioBtn) {
          els.saveAudioBtn.classList.add('hidden');
      }

      els.listenStatus.textContent = 'English (1/1)';
      if (!(await safeSpeakTextAndDelay(sentence.english, 'en', 500))) continue;

      for (let i = 1; i <= 3; i++) {
        els.listenStatus.textContent = `Korean (${i}/3)`;
        const delay = (i === 3 && isBatch && state.batchCurrentIndex < state.settings.batchSize - 1) ? 2000 : (i === 3 ? 0 : 800);
        const onDelayStart = (delay === 2000) ? 
            () => els.listenStatus.textContent = `Pausing before next sentence... (${state.batchCurrentIndex + 1}/${state.settings.batchSize})` : null;
            
        if (!(await safeSpeakTextAndDelay(sentence.korean, 'ko', delay, onDelayStart))) {
          interrupted = true;
          break;
        }
      }
      
      if (!interrupted) {
        playSuccessful = true;
      }
    }
    
    if (playSuccessful) els.listenStatus.textContent = 'Finished.';
  } catch (err) {
    console.error(err);
    els.listenStatus.textContent = 'Error during playback.';
  } finally {
    if (!isBatch) {
      stopBackgroundKeepAlive();
      els.playListenBtn.disabled = false;
      els.autoPlayBtn.disabled = false;
    }
  }
}

async function startBatchPlay() {
  if (state.batchPlayActive) {
    // Stop batch
    state.batchPlayActive = false;
    state.batchPlayPaused = false;
    stopBackgroundKeepAlive();
    speechSynthesis.cancel();
    els.autoPlayBtn.innerHTML = `<i data-lucide="list-video"></i> <span id="auto-play-text">Auto-Play Batch (${state.settings.batchSize})</span>`;
    els.autoPlayBtn.classList.remove('pulse-hover');
    els.pauseBatchBtn.classList.add('hidden');
    els.playListenBtn.disabled = false;
    els.listenStatus.textContent = 'Batch stopped.';
    lucide.createIcons();
    return;
  }

  // Start batch
  state.batchPlayActive = true;
  state.batchPlayPaused = false;
  state.batchCurrentIndex = 0;
  
  startBackgroundKeepAlive();
  
  els.playListenBtn.disabled = true;
  els.autoPlayBtn.innerHTML = `<i data-lucide="square"></i> <span id="auto-play-text">Stop Batch</span>`;
  els.autoPlayBtn.classList.add('pulse-hover');
  
  els.pauseBatchBtn.classList.remove('hidden');
  els.pauseBatchBtn.innerHTML = `<i data-lucide="pause"></i> <span id="pause-batch-text">Pause</span>`;
  
  lucide.createIcons();
  
  while (state.batchCurrentIndex < state.settings.batchSize && state.batchPlayActive) {
    // Check pause
    while (state.batchPlayPaused && state.batchPlayActive) {
      await wait(100);
    }
    
    if (!state.batchPlayActive) break;

    await playListeningSequence(true);
    
    if (!state.batchPlayActive) break;
    
    state.batchCurrentIndex++;
  }
  
  if (state.batchPlayActive) { // Finished normally
    state.batchPlayActive = false;
    state.batchPlayPaused = false;
    stopBackgroundKeepAlive();
    els.autoPlayBtn.innerHTML = `<i data-lucide="list-video"></i> <span id="auto-play-text">Auto-Play Batch (${state.settings.batchSize})</span>`;
    els.autoPlayBtn.classList.remove('pulse-hover');
    els.pauseBatchBtn.classList.add('hidden');
    els.playListenBtn.disabled = false;
    els.listenStatus.textContent = 'Batch finished.';
    lucide.createIcons();
  }
}

function togglePauseBatch() {
  if (!state.batchPlayActive) return;
  state.batchPlayPaused = !state.batchPlayPaused;
  
  if (state.batchPlayPaused) {
    speechSynthesis.cancel(); // Stop current speech immediately
    els.pauseBatchBtn.innerHTML = `<i data-lucide="play"></i> <span id="pause-batch-text">Resume</span>`;
    els.listenStatus.textContent = `Paused... (${state.batchCurrentIndex}/${state.settings.batchSize})`;
  } else {
    els.pauseBatchBtn.innerHTML = `<i data-lucide="pause"></i> <span id="pause-batch-text">Pause</span>`;
  }
  lucide.createIcons();
}

// --- Test Mode ---
function generateTestQuestion() {
  // Reset UI
  els.quizOptions.innerHTML = '';
  els.testWrittenReveal.classList.add('hidden');
  els.testTranslationReveal.classList.add('hidden');
  els.testDetails.classList.add('hidden');
  els.testRepeatBtn.classList.remove('hidden');
  els.testNextBtn.classList.add('hidden');

  // Generate Sentence
  state.currentTestSentence = buildSentence();
  const correctSentence = state.currentTestSentence;

  // Speak it once
  speakText(correctSentence.korean, 'ko', false);

  // Generate Options
  const options = [];
  
  if (state.settings.quizType === 'english') {
    // Correct Option
    options.push({ text: correctSentence.english, correct: true });
    
    // Distractors (random other sentences with same tense, different meaning)
    let availableSentences = sentences.filter(s => s.id !== correctSentence.templateId);
    // shuffle
    availableSentences.sort(() => 0.5 - Math.random());
    
    for (let i = 0; i < 3 && i < availableSentences.length; i++) {
      let availableTenses = [];
      if (state.settings.tensePresent) availableTenses.push('present');
      if (state.settings.tensePast) availableTenses.push('past');
      if (state.settings.tenseFuture) availableTenses.push('future');
      if (availableTenses.length === 0) availableTenses = ['present', 'past', 'future'];
      const randomTense = getRandomItem(availableTenses);
      
      let distractorEng = availableSentences[i].translations[randomTense];
      const korTemplate = availableSentences[i].template;
      
      const tokenDefs = {};
      const regexCat = /\{cat:([^:\}]+):([^\}]+)\}/g;
      let match;
      while ((match = regexCat.exec(korTemplate)) !== null) {
        tokenDefs[match[2]] = match[1];
      }

      const usedWords = new Set();
      distractorEng = distractorEng.replace(/\{([^\}]+)\}/g, (m, id) => {
        let chosenWord = "something";
        
        // Priority 1: Use exact replacement
        if (correctSentence.replacements && correctSentence.replacements[id] && Math.random() > 0.5) {
          const candidate = correctSentence.replacements[id];
          if (!usedWords.has(candidate)) chosenWord = candidate;
        }
        
        // Priority 2: Use random from correct sentence
        if (chosenWord === "something" && correctSentence.replacements) {
          const correctVals = Object.values(correctSentence.replacements).filter(w => !usedWords.has(w));
          if (correctVals.length > 0 && Math.random() > 0.6) {
            chosenWord = getRandomItem(correctVals);
          }
        }

        // Priority 3: Random category
        if (chosenWord === "something") {
          const cat = tokenDefs[id];
          if (cat && wordsByCategory[cat] && wordsByCategory[cat].length > 0) {
             let attempts = 0;
             while (attempts < 10) {
               const randomKorWord = getRandomItem(wordsByCategory[cat]);
               const candidate = vocabulary[randomKorWord].translation;
               if (!usedWords.has(candidate)) {
                 chosenWord = candidate;
                 break;
               }
               attempts++;
             }
          }
        }

        usedWords.add(chosenWord);
        return chosenWord;
      });

      options.push({ text: distractorEng, correct: false });
    }
  } else {
    // Korean Quiz - Distract similar sounding words
    options.push({ text: correctSentence.korean, correct: true });
    
    for (let i = 0; i < 3; i++) {
      let distractorStr = correctSentence.originalTemplate;
      const regex = /\{(noun|verb|particle|cat|word)(?:\:([^:\}]+))(?:\:([^\}]+))?\}/g;
      let lastWord = "";
      
      const usedWords = new Set();
      distractorStr = distractorStr.replace(regex, (match, type, val, id) => {
        let fakeWord = "";
        if (type === 'cat') {
           const words = wordsByCategory[val];
           if (words && words.length > 0) {
             let attempts = 0;
             while(attempts < 10) {
               fakeWord = getRandomItem(words);
               if (!usedWords.has(fakeWord)) break;
               attempts++;
             }
           } else {
             fakeWord = val;
           }
           lastWord = fakeWord;
           usedWords.add(fakeWord);
           return fakeWord;
        } else if (type === 'particle') {
           return resolveParticle(lastWord, val);
        } else if (type === 'verb') {
           let attempts = 0;
           let fakeWordOpt = val;
           while(attempts < 10) {
             fakeWordOpt = getSimilarWord(val);
             if (!usedWords.has(fakeWordOpt)) break;
             attempts++;
           }
           const fakeData = vocabulary[fakeWordOpt];
           if (fakeData && fakeData.conjugations) {
             const formality = correctSentence.korean.endsWith('요') ? 'informal' : 'formal';
             const tense = correctSentence.english.includes('will') ? 'future' : 
                           (correctSentence.english.includes('ed') || correctSentence.english.includes('ate') || correctSentence.english.includes('went') || correctSentence.english.includes('drank') || correctSentence.english.includes('saw') || correctSentence.english.includes('watched') || correctSentence.english.includes('read (past)')) ? 'past' : 'present';
             fakeWord = fakeData.conjugations[`${formality}_${tense}`] || fakeWordOpt;
           } else {
             fakeWord = fakeWordOpt;
           }
           lastWord = fakeWordOpt;
           usedWords.add(fakeWordOpt);
           return fakeWord;
        } else {
           let attempts = 0;
           while(attempts < 10) {
             fakeWord = getSimilarWord(val);
             if (!usedWords.has(fakeWord)) break;
             attempts++;
           }
           lastWord = fakeWord;
           usedWords.add(fakeWord);
           return fakeWord;
        }
      });
      options.push({ text: distractorStr, correct: false });
    }
  }

  // Shuffle options
  options.sort(() => 0.5 - Math.random());
  
  // Render options
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt.text;
    btn.onclick = () => handleAnswer(btn, opt.correct, options);
    els.quizOptions.appendChild(btn);
  });
}

function handleAnswer(selectedBtn, isCorrect, optionsData) {
  // Disable all buttons
  const btns = els.quizOptions.querySelectorAll('.option-btn');
  btns.forEach(b => b.disabled = true);

  if (isCorrect) {
    selectedBtn.classList.add('correct');
    state.stats.correct++;
  } else {
    selectedBtn.classList.add('incorrect');
    state.stats.wrong++;
    // Highlight correct
    btns.forEach((b, idx) => {
      if (optionsData[idx].correct) b.classList.add('correct');
    });
  }

  // Update Score
  els.scoreCorrect.textContent = state.stats.correct;
  els.scoreWrong.textContent = state.stats.wrong;

  // Reveal Sentence
  els.testWrittenReveal.textContent = state.currentTestSentence.korean;
  els.testTranslationReveal.textContent = state.currentTestSentence.english;
  els.testWrittenReveal.classList.remove('hidden');
  els.testTranslationReveal.classList.remove('hidden');
  els.testNextBtn.classList.remove('hidden');
  
  renderSentenceDetails(els.testDetails, state.currentTestSentence);
}

// Bootstrap
window.addEventListener('DOMContentLoaded', init);
