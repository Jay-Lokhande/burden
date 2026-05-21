import type { ConversationRoom, CreateRoomInput } from "@/types/room";
import type { PersonType } from "@/types/person";

export const ROOMS_STORAGE_KEY = "kuch_rooms";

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

function isConversationRoom(value: unknown): value is ConversationRoom {
  if (!value || typeof value !== "object") return false;
  const room = value as Record<string, unknown>;
  return (
    typeof room.roomId === "string" &&
    typeof room.personName === "string" &&
    typeof room.createdAt === "string" &&
    typeof room.lastUpdated === "string" &&
    PERSON_TYPES.includes(room.personType as PersonType)
  );
}

function readRaw(): ConversationRoom[] {
  if (!isBrowser()) return [];

  try {
    const raw = localStorage.getItem(ROOMS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isConversationRoom);
  } catch {
    return [];
  }
}

function writeRaw(rooms: ConversationRoom[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(ROOMS_STORAGE_KEY, JSON.stringify(rooms));
}

function createId(): string {
  if (isBrowser() && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getRooms(): ConversationRoom[] {
  return readRaw().sort(
    (a, b) =>
      new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime(),
  );
}

export function getRoomById(roomId: string): ConversationRoom | null {
  return readRaw().find((room) => room.roomId === roomId) ?? null;
}

export function createRoom(input: CreateRoomInput): ConversationRoom {
  const now = new Date().toISOString();
  const room: ConversationRoom = {
    roomId: createId(),
    personType: input.personType,
    personName: input.personName.trim(),
    createdAt: now,
    lastUpdated: now,
  };

  const rooms = readRaw();
  rooms.unshift(room);
  writeRaw(rooms);
  return room;
}

export function touchRoom(roomId: string): ConversationRoom | null {
  const rooms = readRaw();
  const index = rooms.findIndex((room) => room.roomId === roomId);
  if (index === -1) return null;

  const updated: ConversationRoom = {
    ...rooms[index],
    lastUpdated: new Date().toISOString(),
  };
  rooms[index] = updated;
  writeRaw(rooms);
  return updated;
}

export function updateRoom(
  roomId: string,
  updates: Partial<Pick<ConversationRoom, "personName">>,
): ConversationRoom | null {
  const rooms = readRaw();
  const index = rooms.findIndex((room) => room.roomId === roomId);
  if (index === -1) return null;

  const next: ConversationRoom = {
    ...rooms[index],
    ...updates,
    lastUpdated: new Date().toISOString(),
  };
  rooms[index] = next;
  writeRaw(rooms);
  return next;
}

export function deleteRoom(roomId: string): boolean {
  const rooms = readRaw();
  const next = rooms.filter((room) => room.roomId !== roomId);
  if (next.length === rooms.length) return false;
  writeRaw(next);
  return true;
}
