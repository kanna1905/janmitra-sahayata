export type OnTranscript = (text: string, isFinal: boolean) => void;

export function isSpeechSupported() {
  const w = window as any;
  return !!(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startListening(onTranscript: OnTranscript, opts?: { lang?: string }) {
  const w = window as any;
  const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!SR) throw new Error("SpeechRecognition not supported");
  const recognition = new SR();
  recognition.lang = opts?.lang || "en-IN";
  recognition.interimResults = true;
  recognition.continuous = true;

  recognition.onresult = (event: any) => {
    let interim = "";
    let finalText = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const res = event.results[i];
      if (res.isFinal) finalText += res[0].transcript;
      else interim += res[0].transcript;
    }
    const text = finalText || interim;
    onTranscript(text, !!finalText);
  };

  recognition.onerror = () => {};
  recognition.onend = () => {};
  recognition.start();
  return recognition;
}

export function stopListening(recognition: any | null) {
  try { recognition && recognition.stop(); } catch {}
}

export function speak(text: string, options?: { lang?: string; voiceName?: string }) {
  if (!("speechSynthesis" in window)) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = options?.lang || "en-IN";
  utter.rate = 1;
  utter.pitch = 1;
  if (options?.voiceName) {
    const v = speechSynthesis.getVoices().find((x) => x.name === options.voiceName);
    if (v) utter.voice = v;
  }
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}


