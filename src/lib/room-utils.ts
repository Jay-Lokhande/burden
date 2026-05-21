import { createRoom, getRooms } from "@/lib/room-storage";
import { getVents, updateVent } from "@/lib/storage";
import { getPersonTypeLabel } from "@/lib/person";
import type { ConversationRoom } from "@/types/room";
import type { PersonType } from "@/types/person";
import type { RoomVentGroup, StoredVent } from "@/types/vent";
import { getRoomById } from "@/lib/room-storage";

export const ROOM_MIGRATION_KEY = "kuch_rooms_migrated_v1";

export function formatRoomRecipient(room: ConversationRoom): string {
  if (room.personType === "myself") return "Myself";
  return room.personName.trim() || getPersonTypeLabel(room.personType);
}

export function formatRoomLastActive(isoDate: string): string {
  const date = new Date(isoDate);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function findOrCreateRoom(
  personType: PersonType,
  personName: string,
  cache: ConversationRoom[],
): ConversationRoom {
  const existing = cache.find(
    (r) => r.personType === personType && r.personName === personName,
  );
  if (existing) return existing;

  const room = createRoom({ personType, personName });
  cache.push(room);
  return room;
}

export function migrateLegacyVentsToRooms(): void {
  if (typeof window === "undefined") return;
  if (localStorage.getItem(ROOM_MIGRATION_KEY) === "true") return;

  const vents = getVents();
  const roomCache = getRooms();

  for (const vent of vents) {
    if (vent.roomId || !vent.personType) continue;

    const name = vent.personName?.trim() || getPersonTypeLabel(vent.personType);
    const room = findOrCreateRoom(vent.personType, name, roomCache);
    updateVent(vent.id, {
      roomId: room.roomId,
      personType: vent.personType,
      personName: name,
    });
  }

  localStorage.setItem(ROOM_MIGRATION_KEY, "true");
}

export function groupVentsByRoom(vents: StoredVent[]): RoomVentGroup[] {
  const rooms = getRooms();
  const groups = new Map<string, StoredVent[]>();

  for (const vent of vents) {
    const key = vent.roomId ?? "__legacy__";
    const list = groups.get(key) ?? [];
    list.push(vent);
    groups.set(key, list);
  }

  const result: RoomVentGroup[] = [];

  for (const room of rooms) {
    const roomVents = groups.get(room.roomId);
    if (!roomVents?.length) continue;
    result.push({
      roomId: room.roomId,
      roomLabel: formatRoomRecipient(room),
      personType: room.personType,
      vents: roomVents.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    });
  }

  const legacy = groups.get("__legacy__");
  if (legacy?.length) {
    result.push({
      roomId: "__legacy__",
      roomLabel: "Earlier thoughts",
      vents: legacy.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    });
  }

  return result;
}

export function roomToPersonSelection(room: ConversationRoom) {
  return {
    personType: room.personType,
    personName: room.personName,
  };
}

export function getRoomForVent(vent: StoredVent): ConversationRoom | null {
  if (!vent.roomId) return null;
  return getRoomById(vent.roomId);
}
