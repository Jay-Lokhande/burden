import { touchRoom } from "@/lib/room-storage";
import { deleteVent, getVents, saveVent, updateVent } from "@/lib/storage";
import { isValidVentText, normalizeVentText } from "@/lib/vent-validation";
import type {
  SaveVentResult,
  StoredVent,
  VentActionType,
  VentMetadata,
} from "@/types/vent";

function persistVent(
  text: string,
  actionType: VentActionType,
  metadata?: VentMetadata,
  mood?: string,
): SaveVentResult {
  if (!isValidVentText(text)) {
    return { success: false, error: "empty" };
  }

  const vent = saveVent({
    text: normalizeVentText(text),
    actionType,
    roomId: metadata?.roomId,
    mood: mood?.trim() || undefined,
    personType: metadata?.personType,
    personName: metadata?.personName,
    inputMethod: metadata?.inputMethod,
  });

  if (metadata?.roomId) {
    touchRoom(metadata.roomId);
  }

  return { success: true, vent };
}

export function savePrivateVent(
  text: string,
  metadata?: VentMetadata,
  mood?: string,
): SaveVentResult {
  return persistVent(text, "private", metadata, mood);
}

export function saveForLaterVent(
  text: string,
  metadata?: VentMetadata,
  mood?: string,
): SaveVentResult {
  return persistVent(text, "saved", metadata, mood);
}

export type EditVentResult =
  | { success: true; vent: StoredVent }
  | { success: false; error: "empty" | "not_found" };

export function editVent(
  id: string,
  text: string,
  mood?: string,
): EditVentResult {
  if (!isValidVentText(text)) {
    return { success: false, error: "empty" };
  }

  const trimmedMood = mood?.trim();

  const vent = updateVent(id, {
    text: normalizeVentText(text),
    ...(trimmedMood ? { mood: trimmedMood } : { mood: undefined }),
  });

  if (!vent) return { success: false, error: "not_found" };

  if (vent.roomId) {
    touchRoom(vent.roomId);
  }

  return { success: true, vent };
}

export function removeVent(id: string): boolean {
  return deleteVent(id);
}

export function toggleVentResolved(id: string): StoredVent | null {
  const vent = getVents().find((v) => v.id === id);
  if (!vent) return null;

  const nextResolved = !vent.resolved;

  const updated = updateVent(id, {
    resolved: nextResolved,
    resolvedAt: nextResolved ? new Date().toISOString() : null,
  });

  if (updated?.roomId) {
    touchRoom(updated.roomId);
  }

  return updated;
}

export type { StoredVent };
