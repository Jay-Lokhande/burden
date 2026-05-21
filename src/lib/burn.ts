export const BURN_MESSAGES = {
  title: "It's gone.",
} as const;

export const BURN_CALMING_MESSAGES = [
  "For now, let this rest.",
  "Some thoughts don't need carrying.",
  "You made space.",
  "What you released can stay gone.",
  "There's room to breathe now.",
  "Not everything needs to follow you.",
  "This moment can be lighter.",
] as const;

export const BURN_SOUND_STORAGE_KEY = "kuch_burn_sound";

export const BURN_TIMING = {
  animationMs: 2600,
  messageMs: 4800,
  reducedAnimationMs: 380,
  reducedMessageMs: 3200,
} as const;

export function getRandomBurnMessage(): string {
  const index = Math.floor(Math.random() * BURN_CALMING_MESSAGES.length);
  return BURN_CALMING_MESSAGES[index];
}

export function isBurnSoundEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(BURN_SOUND_STORAGE_KEY) === "true";
}

export function setBurnSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(BURN_SOUND_STORAGE_KEY, enabled ? "true" : "false");
}
