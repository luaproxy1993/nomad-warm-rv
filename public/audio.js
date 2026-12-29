(function (global) {
  'use strict';

// NOMAD-09 audio: real CC-BY Lofi tracks (HTMLAudioElement) + Web Audio ambient beds + tactile SFX

var TRACKS = [
  {
    id: 'cold_rainy',
    title: 'Cold & Rainy',
    artist: 'Purrple Cat',
    license: 'CC BY 4.0',
    src: './audio/lofi_cold_rainy.mp3',
        source: 'OpenGameArt · Purrple Cat Up All Night',
  },
  {
    id: 'just_a_dream',
    title: 'It Was Just a Dream',
    artist: 'Purrple Cat',
    license: 'CC BY 4.0',
    src: './audio/lofi_just_a_dream.mp3',
        source: 'OpenGameArt · Purrple Cat Up All Night',
  },
  {
    id: 'friends_forever',
    title: "I Thought We'd Be Friends Forever",
    artist: 'Purrple Cat',
    license: 'CC BY 4.0',
    src: './audio/lofi_friends_forever.mp3',
        source: 'OpenGameArt · Purrple Cat Up All Night',
  },
  {
    id: 'short_walk',
    title: 'A Short Walk With You',
    artist: 'Purrple Cat',
    license: 'CC BY 4.0',
    src: './audio/lofi_short_walk.mp3',
        source: 'OpenGameArt · Purrple Cat Up All Night',
  },
];

class NomadAudio {
  constructor() {
    this.ctx = null;
    this.running = false;
    this.musicPlaying = false;
    this.musicWanted = false;
    this.trackIndex = 0;
    this.loopOne = false;
    this.loading = false;
    this.loadError = false;
    this.volumes = { music: 0.72, vinyl: 0.28, rain: 0.42, pine: 0.24 };
    this.gains = {};
    this.rainFilter = null;
    this.listeners = new Set();
    this.autoplayPending = false;
    this._autoAttempt = 0;
    this._autoUnlockHandler = null;
    this._playSeq = 0;

    this.musicEl = document.createElement('audio');
    this.musicEl.id = 'lofi-player';
    this.musicEl.preload = 'metadata';
    this.musicEl.playsInline = true;
    this.musicEl.setAttribute('playsinline', '');
    this.musicEl.src = TRACKS[0].src;
    this.musicEl.volume = this.volumes.music;
    this.musicEl.style.display = 'none';
    document.body.appendChild(this.musicEl);

    this.musicEl.addEventListener('loadstart', () => {
      this.loading = true;
      this.loadError = false;
      this._emit();
    });
    this.musicEl.addEventListener('loadedmetadata', () => {
      this.loading = false;
      this._emit();
    });
    this.musicEl.addEventListener('canplay', () => {
      this.loading = false;
      this._emit();
    });
    this.musicEl.addEventListener('waiting', () => {
      if (this.musicWanted) this.loading = true;
      this._emit();
    });
    this.musicEl.addEventListener('playing', () => {
      this.loading = false;
      this.musicPlaying = true;
      this._emit();
    });
    this.musicEl.addEventListener('pause', () => {
      this.musicPlaying = false;
      this._emit();
    });
    this.musicEl.addEventListener('timeupdate', () => this._emit());
    this.musicEl.addEventListener('error', () => {
      this.loading = false;
      this.loadError = true;
      this.musicPlaying = false;
      this._emit();
    });
    this.musicEl.addEventListener('ended', () => {
      if (this.loopOne) {
        this.musicEl.currentTime = 0;
        this._playMusicElement();
      } else {
        this.next(true);
      }
    });
  }

  onChange(fn) {
    this.listeners.add(fn);
  }

  _emit() {
    for (const fn of this.listeners) {
      try { fn(this.snapshot()); } catch (e) {}
    }
  }

  snapshot() {
    const t = TRACKS[this.trackIndex];
    const dur = Number.isFinite(this.musicEl.duration) ? this.musicEl.duration : 0;
    return {
      index: this.trackIndex,
      track: t,
      playing: this.musicPlaying && !this.musicEl.paused,
      wanted: this.musicWanted,
      loading: this.loading,
      error: this.loadError,
      loopOne: this.loopOne,
      currentTime: this.musicEl.currentTime || 0,
      duration: dur,
      ambientOn: this.running,
    };
  }

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this._buildAmbientBeds();
    }
    this._resumeCtx();
  }

  _resumeCtx() {
    if (!this.ctx || this.ctx.state === 'running' || typeof this.ctx.resume !== 'function') {
      return Promise.resolve();
    }
    try {
      const p = this.ctx.resume();
      return Promise.resolve(p).catch(() => {});
    } catch (e) {
      return Promise.resolve();
    }
  }

  _clearAutoplayListeners() {
    if (!this._autoUnlockHandler) return;
    const types = ['pointerdown', 'touchstart', 'keydown', 'pointerup', 'touchend', 'click'];
    for (let i = 0; i < types.length; i++) {
      document.removeEventListener(types[i], this._autoUnlockHandler, true);
    }
    this._autoUnlockHandler = null;
  }

  cancelAutoplay() {
    this.autoplayPending = false;
    this._autoAttempt++;
    this._clearAutoplayListeners();
  }

  startDefaultAudio() {
    if (this._defaultAudioStarted) return;
    this._defaultAudioStarted = true;
    this.autoplayPending = true;

    this._autoUnlockHandler = (e) => {
      if (!this.autoplayPending) {
        this._clearAutoplayListeners();
        return;
      }
      const target = e.target;
      const el = target && target.nodeType === 1 ? target : target && target.parentElement;
      // Leave explicit playback controls to their own click handlers.
      if (el && el.closest && el.closest('#btn-mini-play, #btn-play-track, #btn-audio-toggle-big, #btn-next-track, #btn-mini-next, #btn-prev-track, #track-list')) {
        return;
      }
      this._attemptDefaultAudio();
    };
    const types = ['pointerdown', 'touchstart', 'keydown', 'pointerup', 'touchend', 'click'];
    for (let i = 0; i < types.length; i++) {
      document.addEventListener(types[i], this._autoUnlockHandler, true);
    }
    this._attemptDefaultAudio();
  }

  _attemptDefaultAudio() {
    if (!this.autoplayPending) return;
    const attempt = ++this._autoAttempt;
    let musicPromise;
    let contextPromise;
    try {
      this.ensureCtx();
      this._setAmbient(true);
      contextPromise = this._resumeCtx();
      this.musicWanted = true;
      this.musicEl.volume = this.volumes.music;
      if (!this.musicEl.paused && this.musicPlaying) {
        musicPromise = Promise.resolve();
      } else {
        const seq = ++this._playSeq;
        musicPromise = Promise.resolve(this.musicEl.play()).then(() => {
          if (seq !== this._playSeq && !this.musicWanted) return;
          if (!this.musicEl.paused && this.musicWanted) {
            this.musicPlaying = true;
            this.loading = false;
          }
        });
      }
      this._emit();
    } catch (e) {
      this._deferDefaultAudio();
      return;
    }

    let musicOk = false;
    musicPromise.then(() => {
      musicOk = true;
      this._checkDefaultAudioDone();
    }).catch(() => {
      if (attempt !== this._autoAttempt || !this.autoplayPending) return;
      this._deferDefaultAudio();
    });
    contextPromise.then(() => {
      if (musicOk) this._checkDefaultAudioDone();
      if (this.autoplayPending && musicOk && this.ctx && this.ctx.state !== 'running') {
        this._emit();
      }
    });
  }

  _checkDefaultAudioDone() {
    if (!this.autoplayPending) return;
    if (this.musicWanted && !this.musicEl.paused &&
        (!this.ctx || this.ctx.state === 'running')) {
      this.autoplayPending = false;
      this._clearAutoplayListeners();
    }
    this._emit();
  }

  _deferDefaultAudio() {
    if (!this.autoplayPending) return;
    // Show the actual stopped state while waiting for a user gesture.
    this.musicWanted = false;
    this.musicPlaying = false;
    this.loading = false;
    this.running = false;
    if (this.ctx && this.gains.master) {
      try {
        const now = this.ctx.currentTime;
        this.gains.master.gain.cancelScheduledValues(now);
        this.gains.master.gain.setValueAtTime(0.0001, now);
      } catch (e) {}
    }
    this._emit();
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

    // Soft campsite pine wind (no engine hum)
    const pineSrc = ctx.createBufferSource();
    pineSrc.buffer = this._createNoiseBuffer(5);
    pineSrc.loop = true;
    const pineFilt = ctx.createBiquadFilter();
    pineFilt.type = 'lowpass';
    pineFilt.frequency.value = 420;
    pineFilt.Q.value = 0.6;
    this.gains.pine = ctx.createGain();
    this.gains.pine.gain.value = this.volumes.pine * 0.10;
    pineSrc.connect(pineFilt).connect(this.gains.pine).connect(this.gains.master);
    pineSrc.start();
  }

  _setAmbient(on) {
    this.ensureCtx();
    this.running = on;
    const now = this.ctx.currentTime;
    this.gains.master.gain.cancelScheduledValues(now);
    this.gains.master.gain.setTargetAtTime(on ? 1.0 : 0.0001, now, 0.18);
  }

  // Top-bar / big button: start or stop the whole soundscape (music + ambience).
  toggle() {
    const turnOn = !(this.running || this.musicWanted);
    this.cancelAutoplay();
    this._setAmbient(turnOn);
    if (turnOn) this.playMusic();
    else this.pauseMusic();
    this._emit();
    return turnOn;
  }

  _playMusicElement() {
    this.musicWanted = true;
    this.musicEl.volume = this.volumes.music;
    const seq = ++this._playSeq;
    try {
      const p = this.musicEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (seq !== this._playSeq || !this.musicWanted) return;
          this.musicPlaying = !this.musicEl.paused;
          this.loading = false;
          this._emit();
        }).catch(() => {
          if (seq !== this._playSeq) return;
          // Autoplay rejection or interrupted load: keep UI calm, no console error.
          this.musicPlaying = false;
          this._emit();
        });
      }
    } catch (e) {
      this.musicPlaying = false;
      this._emit();
    }
  }

  playMusic() {
    this.cancelAutoplay();
    this.ensureCtx();
    if (!this.running) this._setAmbient(true);
    if (this.musicEl.readyState < 1) this.loading = true;
    this._playMusicElement();
    this._emit();
  }

  pauseMusic() {
    this.cancelAutoplay();
    this._playSeq++;
    this.musicWanted = false;
    this.musicEl.pause();
    this.musicPlaying = false;
    this._emit();
  }

  toggleMusic() {
    if (this.musicWanted && (!this.musicEl.paused || this.autoplayPending)) this.pauseMusic();
    else this.playMusic();
    return this.musicWanted;
  }

  _loadTrack(idx, autoplay) {
    this.trackIndex = (idx + TRACKS.length) % TRACKS.length;
    this.loading = true;
    this.loadError = false;
    this.musicEl.src = TRACKS[this.trackIndex].src;
    this.musicEl.load();
    if (autoplay) this._playMusicElement();
    this._emit();
  }

  setTrack(idx) {
    if (this.autoplayPending) {
      this.cancelAutoplay();
      this._setAmbient(true);
    }
    const shouldPlay = this.musicWanted || this.running;
    this._loadTrack(idx, shouldPlay || true);
    if (!this.running) this._setAmbient(true);
  }

  next(fromEnded = false) {
    if (this.autoplayPending) {
      this.cancelAutoplay();
      this._setAmbient(true);
    }
    const autoplay = fromEnded ? true : (this.musicWanted || true);
    this._loadTrack(this.trackIndex + 1, autoplay);
    if (!this.running) this._setAmbient(true);
  }

  prev() {
    if (this.autoplayPending) {
      this.cancelAutoplay();
      this._setAmbient(true);
    }
    if (this.musicEl.currentTime > 3) {
      this.musicEl.currentTime = 0;
      if (!this.musicWanted) this.playMusic();
      this._emit();
      return;
    }
    this._loadTrack(this.trackIndex - 1, true);
    if (!this.running) this._setAmbient(true);
  }

  toggleLoopMode() {
    this.loopOne = !this.loopOne;
    this._emit();
    return this.loopOne;
  }

  setVolume(key, val01) {
    this.volumes[key] = val01;
    if (key === 'music') {
      this.musicEl.volume = Math.max(0, Math.min(1, val01));
      return;
    }
    if (!this.ctx || !this.gains[key]) return;
    const scale = key === 'rain' ? 0.22 : key === 'vinyl' ? 0.16 : 0.10;
    this.gains[key].gain.setTargetAtTime(Math.max(0.0001, val01 * scale), this.ctx.currentTime, 0.08);
  }

  setWeatherProfile(weather) {
    if (!this.ctx || !this.rainFilter) return;
    const freqMap = { rain_pine: 980, snow_pass: 540, coast_dusk: 720, aurora_camp: 420 };
    this.rainFilter.frequency.setTargetAtTime(freqMap[weather] || 900, this.ctx.currentTime, 0.35);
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

  global.NOMAD_TRACKS = TRACKS;
  global.NomadAudio = NomadAudio;
})(window);
