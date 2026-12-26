/**
 * Cute procedural Web Audio API sound effects for Robo-Pizza Tycoon.
 * Zero external audio assets needed; respects mute toggle gracefully.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume: number = 0.14,
    delay: number = 0
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /** Warm sizzle-pop when clicking Bake Pizza */
  playBake(comboMultiplier: 1 | 2 | 3 = 1) {
    const pitchBoost = comboMultiplier === 3 ? 1.24 : comboMultiplier === 2 ? 1.12 : 1;
    const jitter = 0.96 + Math.random() * 0.08;
    const base = 340 * pitchBoost * jitter;
    this.playTone(base, base * 1.45, 0.09, 'triangle', 0.14, 0);
    this.playTone(base * 1.5, base * 2.1, 0.08, 'sine', 0.1, 0.045);
  }

  /** Golden oven burst chime every 10th pizza */
  playGoldenBake() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, n * 1.02, 0.16, 'triangle', 0.13, i * 0.055);
    });
  }

  /** Cheerful coin clink */
  playCoin() {
    this.playTone(987.77, 1318.51, 0.11, 'sine', 0.12, 0);
    this.playTone(1318.51, 1567.98, 0.14, 'sine', 0.1, 0.06);
  }

  /** Cute bubbly UI pop */
  playPop() {
    this.playTone(420, 620, 0.07, 'sine', 0.1, 0);
  }

  /** Upgrade / purchase fanfare */
  playUpgrade() {
    const chord = [440, 554.37, 659.25, 880];
    chord.forEach((freq, idx) => {
      this.playTone(freq, freq, 0.18, 'triangle', 0.13, idx * 0.065);
    });
  }

  /** VIP arrival sparkle fanfare */
  playVipArrive() {
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((freq, idx) => {
      this.playTone(freq, freq * 1.03, 0.22, 'sawtooth', 0.07, idx * 0.08);
    });
  }

  /** Big celebration for daily chest, trophy, or branch evolution */
  playCelebration() {
    const melody = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    melody.forEach((freq, idx) => {
      this.playTone(freq, freq, 0.24, 'triangle', 0.14, idx * 0.075);
    });
  }

  /** Subtle combo flame whoosh */
  playComboUp() {
    this.playTone(300, 900, 0.16, 'triangle', 0.12, 0);
  }

  /** Bubbly pop for catching a bouncing mushroom */
  playMushroomCatch(isGolden: boolean = false) {
    if (isGolden) {
      this.playTone(660, 1100, 0.12, 'triangle', 0.15, 0);
      this.playTone(990, 1480, 0.14, 'sine', 0.14, 0.055);
    } else {
      const pitch = 460 + Math.random() * 140;
      this.playTone(pitch, pitch * 1.6, 0.085, 'sine', 0.14, 0);
    }
  }

  /** Happy chirp-boop when petting a robotic pet */
  playPetCuddle() {
    this.playTone(520, 780, 0.09, 'sine', 0.13, 0);
    this.playTone(780, 1040, 0.12, 'triangle', 0.12, 0.07);
  }

  /** Crisp sparkle pop when equipping a robot hat */
  playHatEquip() {
    this.playTone(620, 880, 0.08, 'triangle', 0.12, 0);
    this.playTone(980, 1320, 0.12, 'sine', 0.11, 0.055);
  }

  /** Soft wooden click tick for lucky wheel spin */
  playWheelTick(pitchOffset: number = 0) {
    const base = 520 + pitchOffset * 18;
    this.playTone(base, base * 0.72, 0.04, 'triangle', 0.09, 0);
  }

  /** Energetic disco fanfare when launching Pizza Party Fever x3! */
  playFeverStart() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1318.51];
    notes.forEach((freq, idx) => {
      this.playTone(freq, freq * 1.04, 0.17, 'triangle', 0.14, idx * 0.055);
    });
  }

  /** Adventure fanfare when unlocking a brand-new restaurant world! */
  playWorldUnlock() {
    const notes = [392.0, 523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, idx) => {
      this.playTone(freq, freq * 1.02, 0.22, 'triangle', 0.14, idx * 0.065);
    });
  }

  /** Sparkly teleport chime when switching between unlocked worlds */
  playWorldSwitch() {
    this.playTone(440, 740, 0.11, 'sine', 0.12, 0);
    this.playTone(660, 990, 0.13, 'triangle', 0.11, 0.06);
  }
}

export const soundEngine = new SoundEngine();
