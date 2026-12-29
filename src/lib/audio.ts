/**
 * Lightweight Web Audio synthesizer for:
 * 1. Tactile mechanical micro-click SFX (lamp cord pull, command palette, copy)
 * 2. Peaceful ambient Rhodes-style Maj9 / Min9 chord loop (never auto-plays without user gesture)
 */

let audioCtx: AudioContext | null = null;
let playing = false;
let loopTimer: ReturnType<typeof setInterval> | null = null;
let chordIndex = 0;

// Warm peaceful Maj9 / Min9 / G13 chord progression (Hz)
const PEACEFUL_CHORDS: readonly number[][] = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // Cmaj9
  [220.0, 261.63, 329.63, 392.0, 493.88],  // Am9
  [174.61, 220.0, 261.63, 329.63, 392.0],  // Fmaj9
  [196.0, 246.94, 293.66, 349.23, 440.0],  // G13
];

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playClickSfx(freq = 420): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.055);

    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.065);
  } catch {
    // AudioContext may be blocked prior to gesture; fail silently
  }
}

function playSoftChord(): void {
  if (!playing) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const notes = PEACEFUL_CHORDS[chordIndex % PEACEFUL_CHORDS.length];
    chordIndex += 1;

    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.065;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, start);
      filter.Q.setValueAtTime(0.7, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.02, start + 0.45);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 3.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + 3.5);
    });
  } catch {
    // Fail silently if audio device unavailable
  }
}

export function startAmbient(): void {
  if (playing) return;
  playing = true;
  playSoftChord();
  loopTimer = setInterval(playSoftChord, 3200);
}

export function stopAmbient(): void {
  playing = false;
  if (loopTimer !== null) {
    clearInterval(loopTimer);
    loopTimer = null;
  }
}

export function toggleAmbient(): boolean {
  if (playing) {
    stopAmbient();
  } else {
    startAmbient();
  }
  return playing;
}

export function isAmbientPlaying(): boolean {
  return playing;
}
