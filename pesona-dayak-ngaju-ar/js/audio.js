/**
 * Simulator Audio Alat Musik Dayak Ngaju (Web Audio API) & Narasi Suara (SpeechSynthesis)
 */
window.DayakAR = window.DayakAR || {};

window.DayakAR.Audio = (function () {
  let ctx = null;
  let gongIndex = 0;
  let ensembleTimer = null;
  let ensembleStep = 0;
  let onPulseCallback = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function setPulseCallback(fn) {
    onPulseCallback = fn;
  }

  // Suara Kangkanong (5 nada pentatonis kuningan dengan overtone metalik)
  function playKangkanong(noteIdx = null) {
    const ac = ensureContext();
    const scale = [392.0, 440.0, 523.25, 587.33, 659.25]; // G4, A4, C5, D5, E5
    const idx = noteIdx !== null ? noteIdx % scale.length : gongIndex++ % scale.length;
    const freq = scale[idx];
    const now = ac.currentTime;

    [1, 1.52, 2.38].forEach((mult, i) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * mult, now);

      const peak = i === 0 ? 0.34 : i === 1 ? 0.12 : 0.05;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + (i === 0 ? 1.55 : 0.7));

      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 1.6);
    });

    if (onPulseCallback) onPulseCallback('kangkanong', idx);
  }

  // Suara Gendang Katambung (tabuhan perkusi hangat & dalam)
  function playKatambung(accent = true) {
    const ac = ensureContext();
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 155 : 210, now);
    osc.frequency.exponentialRampToValueAtTime(accent ? 68 : 95, now + 0.18);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(accent ? 0.55 : 0.35, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.36);

    // Sedikit bunyi tamparan kulit (filtered noise)
    const bufferSize = Math.floor(ac.sampleRate * 0.05);
    const buffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = ac.createBufferSource();
    noise.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 950;
    const nGain = ac.createGain();
    nGain.gain.value = 0.18;

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ac.destination);
    noise.start(now);

    if (onPulseCallback) onPulseCallback('katambung', 0);
  }

  // Suara Petikan Kacapi (senar tradisional yang hangat)
  function playKacapi(noteIdx = null) {
    const ac = ensureContext();
    const notes = [293.66, 329.63, 392.0, 440.0, 523.25]; // D4, E4, G4, A4, C5
    const base = notes[noteIdx !== null ? noteIdx % notes.length : Math.floor(Math.random() * notes.length)];
    const now = ac.currentTime;

    const osc = ac.createOscillator();
    const filter = ac.createBiquadFilter();
    const gain = ac.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(base, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.65);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.24, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.9);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.95);

    if (onPulseCallback) onPulseCallback('kacapi', 0);
  }

  // Ansambel Ritmis Gabungan
  function toggleEnsemble() {
    if (ensembleTimer) {
      stopEnsemble();
      return false;
    }

    ensureContext();
    ensembleStep = 0;
    const gongPattern = [0, 2, 1, 3, 4, 3, 2, 1];
    const kacapiPattern = [0, 2, 4, 2, 1, 3, 2, 0];

    const tick = () => {
      const s = ensembleStep % 8;
      if (s % 2 === 0) playKatambung(s % 4 === 0);
      playKangkanong(gongPattern[s]);
      if (s % 2 === 1) playKacapi(kacapiPattern[s]);
      ensembleStep++;
    };

    tick();
    ensembleTimer = setInterval(tick, 340);
    return true;
  }

  function stopEnsemble() {
    if (ensembleTimer) {
      clearInterval(ensembleTimer);
      ensembleTimer = null;
    }
  }

  // Narasi Suara Bahasa Indonesia
  function speak(text, onEnd) {
    if (!('speechSynthesis' in window)) return false;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'id-ID';
    utter.rate = 0.98;
    utter.pitch = 1.0;
    utter.onend = () => { if (onEnd) onEnd(); };
    utter.onerror = () => { if (onEnd) onEnd(); };
    window.speechSynthesis.speak(utter);
    return true;
  }

  function stopSpeak() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  return {
    setPulseCallback,
    playKangkanong,
    playKatambung,
    playKacapi,
    toggleEnsemble,
    stopEnsemble,
    speak,
    stopSpeak
  };
})();
