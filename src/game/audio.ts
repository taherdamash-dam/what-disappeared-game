/**
 * Gentle, kid-friendly procedural Web Audio sound effects.
 * Zero external audio files needed — works 100% offline.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    this.getContext();
  }

  private playTone(
    frequency: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.12,
    delay = 0,
    endFreq?: number
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, startTime);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public click(): void {
    this.playTone(540, 0.065, 'triangle', 0.08, 0, 680);
  }

  public startRound(): void {
    this.playTone(392, 0.12, 'sine', 0.09, 0);
    this.playTone(523.25, 0.16, 'sine', 0.09, 0.08);
  }

  public hideWhoosh(): void {
    this.playTone(460, 0.22, 'triangle', 0.07, 0, 210);
    this.playTone(620, 0.18, 'sine', 0.04, 0.05, 310);
  }

  public revealChime(): void {
    this.playTone(523.25, 0.12, 'triangle', 0.08, 0);
    this.playTone(659.25, 0.16, 'triangle', 0.09, 0.06);
  }

  public tick(): void {
    this.playTone(760, 0.05, 'sine', 0.045, 0, 660);
  }

  public correct(streak = 1): void {
    const pitchBoost = Math.min(streak - 1, 5) * 35;
    this.playTone(523.25 + pitchBoost, 0.16, 'triangle', 0.12, 0);
    this.playTone(659.25 + pitchBoost, 0.18, 'triangle', 0.12, 0.08);
    this.playTone(783.99 + pitchBoost, 0.28, 'sine', 0.14, 0.16);
  }

  public partialCorrect(): void {
    this.playTone(587.33, 0.14, 'triangle', 0.1, 0);
    this.playTone(739.99, 0.2, 'sine', 0.1, 0.09);
  }

  public wrong(): void {
    // Soft wooden low boop — friendly, never startling or scary
    this.playTone(280, 0.16, 'triangle', 0.09, 0, 230);
    this.playTone(220, 0.22, 'sine', 0.08, 0.1, 185);
  }

  public hint(): void {
    this.playTone(698.46, 0.12, 'sine', 0.08, 0);
    this.playTone(880, 0.18, 'sine', 0.09, 0.07);
  }

  public celebration(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.28, 'triangle', 0.11, idx * 0.085);
    });
  }

  public gameOver(): void {
    // Gentle warm winding-down triad (encouraging, not sad/harsh)
    this.playTone(440, 0.22, 'triangle', 0.08, 0);
    this.playTone(392, 0.22, 'triangle', 0.08, 0.14);
    this.playTone(329.63, 0.34, 'sine', 0.09, 0.28);
  }
}

export const soundEngine = new SoundEngine();
