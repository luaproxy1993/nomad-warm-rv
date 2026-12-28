// Pure Web Audio Lofi & Tactile SFX Engine for NOMAD-09
export const TRACKS = [
  {
    id: 'rhodes_rain',
    name: '雨夜公路 · 暖调 Rhodes',
    bpm: 72,
    chords: [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 349.23], // G7
    ],
  },
  {
    id: 'amber_hearth',
    name: '琥珀壁炉 · 深夜微醺',
    bpm: 66,
    chords: [
      [293.66, 349.23, 440.00, 523.25], // Dm7
      [196.00, 246.94, 293.66, 349.23], // G7
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 277.18, 329.63, 392.00], // A7
    ],
  },
  {
    id: 'coast_tape',
    name: '海岸黄昏 · 磁带漫游',
    bpm: 76,
    chords: [
      [233.08, 293.66, 349.23, 440.00], // Bbmaj7
      [196.00, 233.08, 293.66, 349.23], // Gm7
      [261.63, 311.13, 392.00, 466.16], // Cm7
      [174.61, 220.00, 261.63, 311.13], // F7
    ],
  },
];

export class NomadAudio {
  constructor() {
    this.ctx = null;
    this.running = false;
    this.trackIndex = 0;
    this.chordStep = 0;
    this.timer = null;
    this.volumes = { music: 0.65, vinyl: 0.38, rain: 0.55, engine: 0.30 };
    this.gains = {};
    this.rainFilter = null;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this._buildAmbientBeds();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _createNoiseBuffer(seconds = 3) {
    const sr = this.ctx.sampleRate;
    const buf = this.ctx.createBuffer(1, sr * seconds, sr);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04;
      data[i] = last * 2.8;
    }
    return buf;
  }

  _buildAmbientBeds() {
    const ctx = this.ctx;
    this.gains.master = ctx.createGain();
    this.gains.master.gain.value = 0.0001;
    this.gains.master.connect(ctx.destination);

    this.gains.music = ctx.createGain();
    this.gains.music.gain.value = this.volumes.music * 0.24;
    this.gains.music.connect(this.gains.master);

    // Rain / snow noise bed
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = this._createNoiseBuffer(4);
    rainSrc.loop = true;
    this.rainFilter = ctx.createBiquadFilter();
    this.rainFilter.type = 'bandpass';
    this.rainFilter.frequency.value = 920;
    this.rainFilter.Q.value = 0.7;
    this.gains.rain = ctx.createGain();
    this.gains.rain.gain.value = this.volumes.rain * 0.22;
    rainSrc.connect(this.rainFilter).connect(this.gains.rain).connect(this.gains.master);
    rainSrc.start();

    // Vinyl warm crackle/hiss
    const vinylSrc = ctx.createBufferSource();
    const sr = ctx.sampleRate;
    const vBuf = ctx.createBuffer(1, sr * 4, sr);
    const vd = vBuf.getChannelData(0);
    for (let i = 0; i < vd.length; i++) {
      vd[i] = (Math.random() * 2 - 1) * 0.06 + (Math.random() < 0.0009 ? (Math.random() * 2 - 1) * 0.85 : 0);
    }
    vinylSrc.buffer = vBuf;
    vinylSrc.loop = true;
    const vFilt = ctx.createBiquadFilter();
    vFilt.type = 'highpass';
    vFilt.frequency.value = 1800;
    this.gains.vinyl = ctx.createGain();
    this.gains.vinyl.gain.value = this.volumes.vinyl * 0.16;
    vinylSrc.connect(vFilt).connect(this.gains.vinyl).connect(this.gains.master);
    vinylSrc.start();

    // Gentle RV engine low hum
    const engOsc = ctx.createOscillator();
    engOsc.type = 'sine';
    engOsc.frequency.value = 54;
    const engOsc2 = ctx.createOscillator();
    engOsc2.type = 'triangle';
    engOsc2.frequency.value = 81;
    const engFilt = ctx.createBiquadFilter();
    engFilt.type = 'lowpass';
    engFilt.frequency.value = 120;
    this.gains.engine = ctx.createGain();
    this.gains.engine.gain.value = this.volumes.engine * 0.12;
    engOsc.connect(engFilt);
    engOsc2.connect(engFilt);
    engFilt.connect(this.gains.engine).connect(this.gains.master);
    engOsc.start();
    engOsc2.start();
  }

  toggle() {
    this.ensureCtx();
    this.running = !this.running;
    const now = this.ctx.currentTime;
    this.gains.master.gain.cancelScheduledValues(now);
    this.gains.master.gain.setTargetAtTime(this.running ? 1.0 : 0.0001, now, 0.18);
    if (this.running) {
      this._startLoop();
    } else if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    return this.running;
  }

  setTrack(idx) {
    this.trackIndex = idx % TRACKS.length;
    this.chordStep = 0;
    if (this.running) this._startLoop();
  }

  setVolume(key, val01) {
    this.volumes[key] = val01;
    if (!this.ctx || !this.gains[key]) return;
    const scale = key === 'music' ? 0.24 : key === 'rain' ? 0.22 : key === 'vinyl' ? 0.16 : 0.12;
    this.gains[key].gain.setTargetAtTime(val01 * scale, this.ctx.currentTime, 0.08);
  }

  setWeatherProfile(weather, driveMode) {
    if (!this.ctx || !this.rainFilter) return;
    const freqMap = { rain_pine: 980, snow_pass: 540, coast_dusk: 720, aurora_camp: 420 };
    this.rainFilter.frequency.setTargetAtTime(freqMap[weather] || 900, this.ctx.currentTime, 0.35);
    const engScale = driveMode === 'cruise' ? 0.12 : 0.025;
    this.gains.engine.gain.setTargetAtTime(this.volumes.engine * engScale, this.ctx.currentTime, 0.35);
  }

  _startLoop() {
    if (this.timer) clearInterval(this.timer);
    const track = TRACKS[this.trackIndex];
    const barMs = (60 / track.bpm) * 1000 * 4;
    this._playChord(track.chords[this.chordStep % track.chords.length], barMs / 1000);
    this.chordStep++;
    this.timer = setInterval(() => {
      if (!this.running) return;
      const t = TRACKS[this.trackIndex];
      this._playChord(t.chords[this.chordStep % t.chords.length], barMs / 1000);
      this.chordStep++;
    }, barMs);
  }

  _playChord(freqs, dur) {
    if (!this.ctx || !this.running) return;
    const now = this.ctx.currentTime;
    freqs.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filt = this.ctx.createBiquadFilter();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.value = f * (i === 0 ? 0.5 : 1);
      filt.type = 'lowpass';
      filt.frequency.value = 1200;
      gain.gain.setValueAtTime(0.0001, now + i * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.22 / freqs.length, now + i * 0.045 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.96);
      osc.connect(filt).connect(gain).connect(this.gains.music);
      osc.start(now + i * 0.045);
      osc.stop(now + dur);
    });
  }

  // Tactile SFX (always works on user click even if ambient music is off)
  _sfxOut() {
    this.ensureCtx();
    return this.ctx.destination;
  }

  playSwitchClick() {
    const out = this._sfxOut();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.045);
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playSizzle(durationSec = 2.6) {
    const out = this._sfxOut();
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._createNoiseBuffer(3);
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2800;
    bp.Q.value = 1.2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.25);
    g.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    src.connect(bp).connect(g).connect(out);
    src.start(now);
    src.stop(now + durationSec + 0.05);
  }

  playCoffeeBrew() {
    const out = this._sfxOut();
    const now = this.ctx.currentTime;
    // Brief grind hum + warm drip
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.value = 115;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.08, now + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    osc.connect(lp).connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.95);
    setTimeout(() => this.playSizzle(1.8), 650);
  }

  playPurr() {
    const out = this._sfxOut();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 68;
    lfo.frequency.value = 24;
    lfoGain.gain.value = 0.04;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.09, now + 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
    lfo.connect(lfoGain).connect(g.gain);
    osc.connect(g).connect(out);
    osc.start(now);
    lfo.start(now);
    osc.stop(now + 1.2);
    lfo.stop(now + 1.2);
  }

  playWaterMist() {
    const out = this._sfxOut();
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this._createNoiseBuffer(2);
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1400;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.12, now + 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
    src.connect(lp).connect(g).connect(out);
    src.start(now);
    src.stop(now + 1.65);
  }

  playChime() {
    const out = this._sfxOut();
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.001, now + idx * 0.09);
      g.gain.linearRampToValueAtTime(0.09, now + idx * 0.09 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 0.55);
      osc.connect(g).connect(out);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.6);
    });
  }
}
