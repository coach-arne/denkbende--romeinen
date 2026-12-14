const synth: SpeechSynthesis | null =
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

export const canSpeak = synth !== null;

let voice: SpeechSynthesisVoice | null = null;

/** Voorkeur: Vlaams, dan elk Nederlands. Safari laadt stemmen laat, dus we proberen het bij elk gebruik opnieuw. */
const findVoice = (): SpeechSynthesisVoice | null => {
  if (!synth) return null;
  try {
    const voices = synth.getVoices();
    return voices.find((v) => /^nl[-_]BE/i.test(v.lang)) ?? voices.find((v) => /^nl/i.test(v.lang)) ?? null;
  } catch {
    return null;
  }
};

if (synth) {
  voice = findVoice();
  synth.addEventListener?.('voiceschanged', () => {
    voice = findVoice();
  });
}

export const stopSpeaking = (): void => {
  try {
    synth?.cancel();
  } catch {
    /* niets om te stoppen */
  }
};

/** Safari slikt een speak() op die direct na cancel() komt, daarom een korte pauze. */
const SAFARI_CANCEL_DELAY_MS = 60;

export const speak = (text: string): void => {
  if (!synth || !text) return;
  try {
    const wasBusy = synth.speaking || synth.pending;
    if (wasBusy) synth.cancel();
    const start = () => {
      voice = voice ?? findVoice();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = voice?.lang ?? 'nl-BE';
      if (voice) utterance.voice = voice;
      utterance.rate = 0.9;
      synth.speak(utterance);
    };
    if (wasBusy) window.setTimeout(start, SAFARI_CANCEL_DELAY_MS);
    else start();
  } catch {
    /* voorlezen is een extraatje: fouten mogen de app niet breken */
  }
};
