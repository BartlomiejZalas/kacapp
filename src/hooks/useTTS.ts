import { useCallback } from 'react';

/**
 * Lista głosów w Chrome bywa pusta przy pierwszym wywołaniu (ładuje się asynchronicznie),
 * dlatego trzymamy ją w cache i odświeżamy na `voiceschanged`.
 */
let cachedVoices: SpeechSynthesisVoice[] = [];

const getSynth = (): SpeechSynthesis | null =>
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

const refreshVoices = () => {
  const synth = getSynth();
  if (synth) cachedVoices = synth.getVoices();
};

if (getSynth()) {
  refreshVoices();
  getSynth()!.addEventListener('voiceschanged', refreshVoices);
}

/**
 * Numer „pokolenia” mowy. Rośnie przy każdym speak() i stopSpeaking(), więc wypowiedź
 * zawsze wie, czy nadal jest tą aktualną. Zdarzenia spóźnione albo zdublowane
 * (część silników zgłasza dla jednej wypowiedzi i `end`, i `error`, a przerwanie
 * przez cancel() przychodzi asynchronicznie) nie mogą już popchnąć kolejki dalej.
 */
let generation = 0;

/**
 * Chrome potrafi zebrać wypowiedź z pamięci w trakcie czytania - wtedy `end` nie
 * przychodzi nigdy i odtwarzanie dialogu staje. Trzymamy ją tutaj do końca.
 */
let activeUtterance: SpeechSynthesisUtterance | null = null;

/** Przerywa mowę. Callback `onEnd` przerwanej wypowiedzi NIE jest wywoływany. */
export const stopSpeaking = () => {
  generation += 1;
  activeUtterance = null;
  getSynth()?.cancel();
};

export interface SpeakOptions {
  lang?: string;
  /** Wywoływane raz, gdy wypowiedź dobiegła końca (albo się nie udała) i nic jej nie zastąpiło. */
  onEnd?: () => void;
  /** Numer rozmówcy - inny głos, a gdy system ma tylko jeden, inna wysokość tonu. */
  voiceVariant?: number;
  rate?: number;
}

export const useTTS = () => {
  const speak = useCallback((text: string, options: SpeakOptions = {}) => {
    const { lang = 'ru-RU', onEnd, voiceVariant = 0, rate = 1 } = options;
    const synth = getSynth();
    if (!synth) {
      onEnd?.();
      return;
    }

    generation += 1;
    const token = generation;

    // cancel() tylko wtedy, gdy jest co przerywać. Wołany „na zapas” tuż przed speak()
    // rozjeżdża kolejkę w silnikach mobilnych (gubione albo powtórzone zdarzenia).
    if (synth.speaking || synth.pending) synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;

    let settled = false;
    const finish = () => {
      if (settled) return; // `end` i `error` dla tej samej wypowiedzi liczymy raz
      settled = true;
      if (activeUtterance === utterance) activeUtterance = null;
      // Wypowiedź zastąpiona nową albo zatrzymana - jej koniec nikogo już nie obchodzi.
      if (token === generation) onEnd?.();
    };
    utterance.onend = finish;
    // Bez tego nieudana wypowiedź zatrzymałaby odtwarzanie dialogu.
    utterance.onerror = finish;

    if (cachedVoices.length === 0) refreshVoices();
    const langVoices = cachedVoices.filter((v) => v.lang.replace('_', '-').startsWith(lang.slice(0, 2)));

    if (langVoices.length > 0) {
      const googleVoices = langVoices.filter((v) => v.name.includes('Google'));
      const available = googleVoices.length > 0 ? googleVoices : langVoices;
      utterance.voice = available[voiceVariant % available.length];
      // Jeden głos w systemie - różnicujemy rozmówców wysokością tonu.
      if (available.length === 1) {
        utterance.pitch = voiceVariant % 2 === 0 ? 0.9 : 1.35;
      }
    }

    activeUtterance = utterance;
    synth.speak(utterance);
  }, []);

  return { speak, stop: stopSpeaking };
};
