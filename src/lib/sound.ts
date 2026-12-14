type AudioContextConstructor = typeof AudioContext;
type WindowWithWebkitAudio = Window & { webkitAudioContext?: AudioContextConstructor };

let context: AudioContext | null = null;

const getContext = (): AudioContext | null => {
  if (context) return context;
  const Ctor = window.AudioContext ?? (window as WindowWithWebkitAudio).webkitAudioContext;
  if (!Ctor) return null;
  context = new Ctor();
  return context;
};

const NOTES = { correct: [523, 784], wrong: [311, 233] } as const;

/**
 * Speelt een kort tweetonig geluidje. Moet vanuit een klik/tik worden aangeroepen:
 * Safari start een AudioContext anders in de toestand "suspended".
 */
export const playTone = (correct: boolean): void => {
  try {
    const ctx = getContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') void ctx.resume();
    NOTES[correct ? 'correct' : 'wrong'].forEach((frequency, i) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = ctx.currentTime + i * 0.12;
      oscillator.type = correct ? 'triangle' : 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.28);
      oscillator.connect(gain);
      gain.connect(ctx.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.3);
    });
  } catch {
    /* geluid is een extraatje */
  }
};
