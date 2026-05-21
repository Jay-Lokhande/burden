import type { EmotionalMood, SilhouetteType } from "@/types/release-room";

export const RELEASE_ROOM_STORAGE_KEY = "kuch_release_room_session";

export const SESSION_MAX_MS = 90_000;

export const CALM_MESSAGE = "That's enough for today.";

export const METER_FINISH_THRESHOLD = 12;

export const SILHOUETTE_OPTIONS: {
  id: SilhouetteType;
  label: string;
  description: string;
}[] = [
  {
    id: "male",
    label: "Masculine form",
    description: "Broad, steady outline",
  },
  {
    id: "female",
    label: "Feminine form",
    description: "Soft, flowing outline",
  },
  {
    id: "neutral",
    label: "Neutral form",
    description: "Simple, open outline",
  },
];

export const MOOD_OPTIONS: {
  id: EmotionalMood;
  label: string;
  description: string;
}[] = [
  {
    id: "sad",
    label: "Sad",
    description: "Slow, soft letting go",
  },
  {
    id: "frustrated",
    label: "Frustrated",
    description: "Steady symbolic release",
  },
  {
    id: "angry",
    label: "Angry",
    description: "Stronger symbolic outlet",
  },
  {
    id: "numb",
    label: "Numb",
    description: "Gentle, gradual easing",
  },
];

export interface MoodConfig {
  meterDrain: number;
  throwDistancePx: number;
  initialBubbles: number;
  scribbleEnabled: boolean;
  strongTap: boolean;
  hardWordThrow: boolean;
  arenaTone: string;
  hint: string;
}

export const MOOD_CONFIG: Record<EmotionalMood, MoodConfig> = {
  sad: {
    meterDrain: 10,
    throwDistancePx: 80,
    initialBubbles: 5,
    scribbleEnabled: false,
    strongTap: false,
    hardWordThrow: false,
    arenaTone: "release-arena--sad",
    hint: "Place words softly · gentle taps · let bubbles go",
  },
  frustrated: {
    meterDrain: 14,
    throwDistancePx: 64,
    initialBubbles: 6,
    scribbleEnabled: false,
    strongTap: false,
    hardWordThrow: false,
    arenaTone: "release-arena--frustrated",
    hint: "Throw notes away · burst what weighs on you",
  },
  angry: {
    meterDrain: 20,
    throwDistancePx: 40,
    initialBubbles: 8,
    scribbleEnabled: true,
    strongTap: true,
    hardWordThrow: true,
    arenaTone: "release-arena--angry",
    hint: "Scribble · sling words · tap the form · burst bubbles",
  },
  numb: {
    meterDrain: 7,
    throwDistancePx: 90,
    initialBubbles: 4,
    scribbleEnabled: false,
    strongTap: false,
    hardWordThrow: false,
    arenaTone: "release-arena--numb",
    hint: "Small releases add up · no rush",
  },
};

export const NAME_SUGGESTIONS = [
  "Boss",
  "Dad",
  "Priya",
  "Myself",
  "Partner",
  "Friend",
];

export const QUICK_NOTE_PHRASES = [
  "What you said",
  "What you didn't say",
  "The weight",
  "The silence",
  "Not fair",
];

export const ANGRY_QUICK_WORDS = [
  "Enough",
  "Unfair",
  "Why",
  "Stop",
  "Tired",
];

export function getMoodConfig(mood: EmotionalMood): MoodConfig {
  return MOOD_CONFIG[mood];
}

export function createId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function loadLastSession(): {
  silhouette: SilhouetteType;
  name: string;
  mood: EmotionalMood;
} | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(RELEASE_ROOM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      silhouette?: SilhouetteType;
      name?: string;
      mood?: EmotionalMood;
    };
    if (
      parsed.silhouette &&
      parsed.name &&
      parsed.mood &&
      SILHOUETTE_OPTIONS.some((o) => o.id === parsed.silhouette) &&
      MOOD_OPTIONS.some((o) => o.id === parsed.mood)
    ) {
      return {
        silhouette: parsed.silhouette,
        name: parsed.name.trim(),
        mood: parsed.mood,
      };
    }
    if (parsed.silhouette && parsed.name) {
      return {
        silhouette: parsed.silhouette,
        name: parsed.name.trim(),
        mood: "frustrated",
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function saveLastSession(
  silhouette: SilhouetteType,
  name: string,
  mood: EmotionalMood,
): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(
    RELEASE_ROOM_STORAGE_KEY,
    JSON.stringify({ silhouette, name: name.trim(), mood }),
  );
}

export function randomInRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}
