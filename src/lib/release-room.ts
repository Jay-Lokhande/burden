import type { SilhouetteType } from "@/types/release-room";

export const RELEASE_ROOM_STORAGE_KEY = "kuch_release_room_session";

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

export const CALM_MESSAGE = "That's enough for today.";

export const MIN_RELEASE_ACTIONS = 4;

export function createId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function loadLastSession(): {
  silhouette: SilhouetteType;
  name: string;
} | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(RELEASE_ROOM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      silhouette?: SilhouetteType;
      name?: string;
    };
    if (
      parsed.silhouette &&
      parsed.name &&
      SILHOUETTE_OPTIONS.some((o) => o.id === parsed.silhouette)
    ) {
      return { silhouette: parsed.silhouette, name: parsed.name.trim() };
    }
  } catch {
    return null;
  }
  return null;
}

export function saveLastSession(
  silhouette: SilhouetteType,
  name: string,
): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(
    RELEASE_ROOM_STORAGE_KEY,
    JSON.stringify({ silhouette, name: name.trim() }),
  );
}

export function randomInRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}
