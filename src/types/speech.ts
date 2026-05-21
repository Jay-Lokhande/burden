export type SpeechLanguageId = "en-in" | "en" | "hi" | "hinglish";

export type SpeechSessionStatus =
  | "idle"
  | "listening"
  | "paused"
  | "error"
  | "unsupported";

export interface SpeechLanguageOption {
  id: SpeechLanguageId;
  label: string;
  bcp47: string;
}
