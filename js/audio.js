// Synthesized kid-friendly sound effects using Web Audio API (100% offline, zero external files)
const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration = 0.12, type = 'sine', volume = 0.14, delay = 0, slideTo = null) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      enabled = !enabled;
      if (enabled) this.pop();
      return enabled;
    },
    pop() {
      playTone(460, 0.08, 'sine', 0.12, 0, 620);
    },
    flip() {
      playTone(320, 0.09, 'triangle', 0.12, 0, 560);
    },
    nav() {
      playTone(392, 0.08, 'triangle', 0.08, 0, 440);
    },
    correct() {
      playTone(523.25, 0.13, 'triangle', 0.16, 0);
      playTone(659.25, 0.13, 'triangle', 0.16, 0.09);
      playTone(783.99, 0.22, 'triangle', 0.18, 0.18);
    },
    wrong() {
      playTone(280, 0.14, 'sawtooth', 0.07, 0, 220);
      playTone(220, 0.2, 'sawtooth', 0.06, 0.12, 180);
    },
    star() {
      playTone(880, 0.11, 'sine', 0.12, 0, 1174.66);
      playTone(1318.5, 0.18, 'sine', 0.1, 0.08);
    },
    fanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        playTone(n, i === notes.length - 1 ? 0.42 : 0.14, 'triangle', 0.16, i * 0.11);
      });
      playTone(1318.5, 0.45, 'sine', 0.09, 0.35);
    },
    droplet() {
      playTone(680, 0.09, 'sine', 0.11, 0, 980);
    },
    stamp() {
      playTone(150, 0.11, 'triangle', 0.22, 0, 65);
      playTone(95, 0.08, 'sine', 0.16, 0.03, 55);
    },
    boing() {
      playTone(220, 0.18, 'sine', 0.14, 0, 420);
      playTone(420, 0.16, 'sine', 0.1, 0.12, 260);
    },
    gavel() {
      playTone(300, 0.06, 'triangle', 0.18, 0, 120);
      playTone(300, 0.07, 'triangle', 0.18, 0.12, 110);
    }
  };
})();
