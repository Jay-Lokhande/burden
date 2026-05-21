import type { PersonType } from "@/types/person";
import type { SaveLetterInput, UnsentLetter } from "@/types/letter";

export const LETTERS_STORAGE_KEY = "kuch_letters";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function isUnsentLetter(value: unknown): value is UnsentLetter {
  if (!value || typeof value !== "object") return false;
  const letter = value as Record<string, unknown>;
  return (
    typeof letter.id === "string" &&
    typeof letter.roomId === "string" &&
    typeof letter.recipient === "string" &&
    typeof letter.body === "string" &&
    typeof letter.personType === "string" &&
    typeof letter.personName === "string" &&
    typeof letter.createdAt === "string" &&
    (letter.sourceVentId === undefined ||
      typeof letter.sourceVentId === "string")
  );
}

function createId(): string {
  if (isBrowser() && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function readRaw(): UnsentLetter[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(LETTERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isUnsentLetter);
  } catch {
    return [];
  }
}

function writeRaw(letters: UnsentLetter[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(LETTERS_STORAGE_KEY, JSON.stringify(letters));
}

export function getLetters(): UnsentLetter[] {
  return readRaw().sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

export function getLettersByRoomId(roomId: string): UnsentLetter[] {
  return readRaw()
    .filter((letter) => letter.roomId === roomId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
}

export function saveLetter(input: SaveLetterInput): UnsentLetter {
  const letter: UnsentLetter = {
    id: createId(),
    roomId: input.roomId,
    recipient: input.recipient,
    body: input.body.trim(),
    personType: input.personType,
    personName: input.personName,
    createdAt: new Date().toISOString(),
    ...(input.sourceVentId ? { sourceVentId: input.sourceVentId } : {}),
  };

  const letters = readRaw();
  letters.unshift(letter);
  writeRaw(letters);
  return letter;
}

export function deleteLetter(id: string): boolean {
  const letters = readRaw();
  const next = letters.filter((letter) => letter.id !== id);
  if (next.length === letters.length) return false;
  writeRaw(next);
  return true;
}
