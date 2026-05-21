import type { PersonType } from "@/types/person";

export type VentActionId = "burn" | "private" | "later";

export type ActionButtonVariant = "burn" | "private" | "later";

/** How a vent was saved in local storage */
export type VentActionType = "private" | "saved";

export type VentFilter = "all" | "private" | "saved";

export type VentInputMethod = "voice" | "text";

export interface StoredVent {
  id: string;
  text: string;
  createdAt: string;
  actionType: VentActionType;
  roomId?: string;
  mood?: string;
  resolved?: boolean;
  resolvedAt?: string;
  personType?: PersonType;
  personName?: string;
  inputMethod?: VentInputMethod;
}

export interface VentMetadata {
  roomId: string;
  personType: PersonType;
  personName: string;
  inputMethod: VentInputMethod;
}

export interface SaveVentInput {
  text: string;
  actionType: VentActionType;
  roomId?: string;
  mood?: string;
  personType?: PersonType;
  personName?: string;
  inputMethod?: VentInputMethod;
}

export interface UpdateVentInput {
  text?: string;
  actionType?: VentActionType;
  roomId?: string;
  mood?: string;
  resolved?: boolean;
  resolvedAt?: string | null;
  personType?: PersonType;
  personName?: string;
  inputMethod?: VentInputMethod;
}

export type SaveVentResult =
  | { success: true; vent: StoredVent }
  | { success: false; error: "empty" };

export interface VentState {
  content: string;
  charCount: number;
}

export interface RoomVentGroup {
  roomId: string;
  roomLabel: string;
  personType?: PersonType;
  vents: StoredVent[];
}
