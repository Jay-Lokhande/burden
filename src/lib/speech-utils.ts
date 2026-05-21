import type { SpeechLanguageId, SpeechLanguageOption } from "@/types/speech";

export const SPEECH_LANG_STORAGE_KEY = "kuch_speech_lang";

export const SPEECH_LANGUAGES: SpeechLanguageOption[] = [
  { id: "en-in", label: "English (India)", bcp47: "en-IN" },
  { id: "en", label: "English", bcp47: "en-US" },
  { id: "hi", label: "Hindi", bcp47: "hi-IN" },
  { id: "hinglish", label: "Hinglish", bcp47: "en-IN" },
];

export function getLanguageOption(id: SpeechLanguageId): SpeechLanguageOption {
  return SPEECH_LANGUAGES.find((lang) => lang.id === id) ?? SPEECH_LANGUAGES[0];
}

export function getStoredSpeechLanguage(): SpeechLanguageId {
  if (typeof window === "undefined") return "en-in";
  const stored = localStorage.getItem(SPEECH_LANG_STORAGE_KEY);
  if (SPEECH_LANGUAGES.some((lang) => lang.id === stored)) {
    return stored as SpeechLanguageId;
  }
  return "en-in";
}

export function setStoredSpeechLanguage(id: SpeechLanguageId): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(SPEECH_LANG_STORAGE_KEY, id);
}

export function isSecureSpeechContext(): boolean {
  if (typeof window === "undefined") return false;
  return window.isSecureContext;
}

export function getSpeechRecognitionConstructor():
  | (new () => SpeechRecognition)
  | null {
  if (typeof window === "undefined") return null;

  const win = window as Window & {
    SpeechRecognition?: new () => SpeechRecognition;
    webkitSpeechRecognition?: new () => SpeechRecognition;
  };

  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return Boolean(getSpeechRecognitionConstructor()) && isSecureSpeechContext();
}

export function getSpeechUnsupportedReason(): string | null {
  if (typeof window === "undefined") return null;
  if (!getSpeechRecognitionConstructor()) {
    return "Voice input needs Chrome or Edge. Firefox and Safari have limited support.";
  }
  if (!isSecureSpeechContext()) {
    return "Voice input requires HTTPS or localhost. Open the site via https:// or http://localhost.";
  }
  return null;
}

export function createSpeechRecognition(): SpeechRecognition | null {
  const Ctor = getSpeechRecognitionConstructor();
  if (!Ctor) return null;
  return new Ctor();
}

export function parseRecognitionResults(
  results: SpeechRecognitionResultList,
): { finalText: string; interimText: string } {
  let finalText = "";
  let interimText = "";

  for (let i = 0; i < results.length; i++) {
    const result = results[i];
    const transcript = result[0]?.transcript ?? "";
    if (result.isFinal) {
      finalText += transcript;
    } else {
      interimText += transcript;
    }
  }

  return { finalText, interimText };
}

export function joinTranscript(base: string, addition: string): string {
  const trimmedBase = base.trimEnd();
  const trimmedAdd = addition.trim();
  if (!trimmedAdd) return base;
  if (!trimmedBase) return trimmedAdd;
  const needsSpace = !trimmedBase.endsWith(" ") && !trimmedAdd.startsWith(" ");
  return `${trimmedBase}${needsSpace ? " " : ""}${trimmedAdd}`;
}

export function mapSpeechError(error: string): string {
  switch (error) {
    case "not-allowed":
    case "service-not-allowed":
      return "Microphone access wasn't granted. Allow the mic in your browser settings, then try again.";
    case "no-speech":
      return "No speech was detected. Try speaking a little louder.";
    case "audio-capture":
      return "No microphone was found on this device.";
    case "network":
      return "Voice input needs an internet connection in this browser.";
    case "aborted":
      return "Listening stopped.";
    default:
      return `Voice input error (${error}). You can still type your thoughts.`;
  }
}
