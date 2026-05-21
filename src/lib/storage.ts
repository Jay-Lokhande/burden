import type { PersonType } from "@/types/person";
import type {
  SaveVentInput,
  StoredVent,
  UpdateVentInput,
  VentInputMethod,
} from "@/types/vent";

export const VENTS_STORAGE_KEY = "kuch_vents";

const PERSON_TYPES: PersonType[] = [
  "boss",
  "parent",
  "partner",
  "friend",
  "teacher",
  "colleague",
  "stranger",
  "myself",
  "custom",
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function isStoredVent(value: unknown): value is StoredVent {
  if (!value || typeof value !== "object") return false;

  const vent = value as Record<string, unknown>;

  return (
    typeof vent.id === "string" &&
    typeof vent.text === "string" &&
    typeof vent.createdAt === "string" &&
    (vent.actionType === "private" || vent.actionType === "saved") &&
    (vent.mood === undefined || typeof vent.mood === "string") &&
    (vent.resolved === undefined || typeof vent.resolved === "boolean") &&
    (vent.resolvedAt === undefined || typeof vent.resolvedAt === "string") &&
    (vent.personType === undefined ||
      PERSON_TYPES.includes(vent.personType as PersonType)) &&
    (vent.roomId === undefined || typeof vent.roomId === "string") &&
    (vent.personName === undefined || typeof vent.personName === "string") &&
    (vent.inputMethod === undefined ||
      vent.inputMethod === "voice" ||
      vent.inputMethod === "text")
  );
}

function readRaw(): StoredVent[] {
  if (!isBrowser()) return [];

  try {
    const raw = localStorage.getItem(VENTS_STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isStoredVent);
  } catch {
    return [];
  }
}

function writeRaw(vents: StoredVent[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(VENTS_STORAGE_KEY, JSON.stringify(vents));
}

function createId(): string {
  if (isBrowser() && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getVents(): StoredVent[] {
  return readRaw().sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/** Saved vents for a room, oldest first (journal order) */
export function getVentsByRoomId(roomId: string): StoredVent[] {
  return readRaw()
    .filter((vent) => vent.roomId === roomId)
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
}

export function countVentsByRoomId(roomId: string): number {
  return readRaw().filter((vent) => vent.roomId === roomId).length;
}

export function saveVent(input: SaveVentInput): StoredVent {
  const vent: StoredVent = {
    id: createId(),
    text: input.text,
    createdAt: new Date().toISOString(),
    actionType: input.actionType,
    ...(input.mood !== undefined ? { mood: input.mood } : {}),
    ...(input.roomId !== undefined ? { roomId: input.roomId } : {}),
    ...(input.personType !== undefined ? { personType: input.personType } : {}),
    ...(input.personName !== undefined ? { personName: input.personName } : {}),
    ...(input.inputMethod !== undefined
      ? { inputMethod: input.inputMethod }
      : {}),
  };

  const vents = readRaw();
  vents.unshift(vent);
  writeRaw(vents);

  return vent;
}

export function updateVent(
  id: string,
  updates: UpdateVentInput,
): StoredVent | null {
  const vents = readRaw();
  const index = vents.findIndex((vent) => vent.id === id);

  if (index === -1) return null;

  const current = vents[index];
  const { resolvedAt, mood, ...rest } = updates;

  const next: StoredVent = { ...current, ...rest };

  if (resolvedAt === null) {
    delete next.resolvedAt;
  } else if (resolvedAt !== undefined) {
    next.resolvedAt = resolvedAt;
  }

  if ("mood" in updates) {
    if (mood === undefined) {
      delete next.mood;
    } else {
      next.mood = mood;
    }
  }

  vents[index] = next;
  writeRaw(vents);

  return next;
}

export function deleteVent(id: string): boolean {
  const vents = readRaw();
  const next = vents.filter((vent) => vent.id !== id);

  if (next.length === vents.length) return false;

  writeRaw(next);
  return true;
}

export type { VentInputMethod };
