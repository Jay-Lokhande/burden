import {
  getStoredPersonCategory,
  getStoredPersonDisplay,
} from "@/lib/person";
import { formatRoomRecipient, getRoomForVent } from "@/lib/room-utils";
import type { StoredVent, VentFilter } from "@/types/vent";

const PREVIEW_MAX_LENGTH = 140;

export function getVentPreview(text: string, maxLength = PREVIEW_MAX_LENGTH): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxLength) return trimmed;
  return `${trimmed.slice(0, maxLength).trimEnd()}…`;
}

export function formatVentDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  const time = date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });

  if (isToday) return `Today · ${time}`;
  if (isYesterday) return `Yesterday · ${time}`;

  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: date.getFullYear() !== now.getFullYear() ? "numeric" : undefined,
  });
}

export function filterAndSearchVents(
  vents: StoredVent[],
  options: { filter: VentFilter; query: string },
): StoredVent[] {
  let result = vents;

  if (options.filter === "private") {
    result = result.filter((vent) => vent.actionType === "private");
  } else if (options.filter === "saved") {
    result = result.filter((vent) => vent.actionType === "saved");
  }

  const query = options.query.trim().toLowerCase();
  if (!query) return result;

  return result.filter((vent) => {
    const recipient = getStoredPersonDisplay(vent)?.toLowerCase() ?? "";
    const category = getStoredPersonCategory(vent)?.toLowerCase() ?? "";
    const room = getRoomForVent(vent);
    const roomLabel = room ? formatRoomRecipient(room).toLowerCase() : "";
    return (
      vent.text.toLowerCase().includes(query) ||
      vent.mood?.toLowerCase().includes(query) ||
      recipient.includes(query) ||
      category.includes(query) ||
      roomLabel.includes(query)
    );
  });
}

export function getActionLabel(actionType: StoredVent["actionType"]): string {
  return actionType === "private" ? "Private" : "Saved for later";
}
