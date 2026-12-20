// Pure Web Audio API harmonic crystal-harp synthesizer (zero external audio files).
// Strictly opt-in: remains silent until the user explicitly toggles sound on.

class CrystalAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private lastHoverAt = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.ensureContext();
      this.playChord([523.25, 659.25, 783.99, 1046.5], 0.045, 1.8);
    }
    return this.enabled;
  }

  private playTone(
    freq: number,
    gainPeak: number,
    duration: number,
    type: OscillatorType = 'sine',
    delay = 0
  ) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Subtle crystal shimmer harmonic
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2.003, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(gainPeak * 0.22, now + 0.012);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.65);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(ctx.destination);
    overtoneGain.connect(ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.04);
    overtone.stop(now + duration + 0.04);
  }

  public playChord(freqs: number[], peak = 0.035, duration = 1.6) {
    freqs.forEach((f, idx) => {
      this.playTone(f, peak / Math.sqrt(idx + 1), duration, 'sine', idx * 0.055);
    });
  }

  public hoverTick() {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastHoverAt < 90) return;
    this.lastHoverAt = now;
    const scale = [1174.66, 1318.51, 1567.98, 1760.0];
    const freq = scale[Math.floor(Math.random() * scale.length)];
    this.playTone(freq, 0.016, 0.36, 'sine');
  }

  public clickFacet() {
    this.playTone(987.77, 0.04, 0.55, 'sine');
    this.playTone(1479.98, 0.022, 0.42, 'sine', 0.035);
  }

  public switchMood(mood: 'pearl' | 'dusk' | 'nocturne') {
    if (mood === 'pearl') this.playChord([587.33, 880, 1174.66], 0.038, 1.3);
    else if (mood === 'dusk') this.playChord([440, 523.25, 659.25, 987.77], 0.036, 1.5);
    else this.playChord([293.66, 440, 523.25, 783.99], 0.04, 1.9);
  }

  public openCoffret() {
    this.playChord([523.25, 659.25, 783.99, 987.77, 1318.51, 1567.98], 0.042, 2.5);
  }

  public closeCoffret() {
    this.playChord([659.25, 523.25, 392.0], 0.03, 1.1);
  }

  public addToBag() {
    this.playTone(783.99, 0.04, 0.42, 'sine');
    this.playTone(1174.66, 0.038, 0.65, 'sine', 0.065);
  }
}

export const crystalAudio = new CrystalAudioEngine();
