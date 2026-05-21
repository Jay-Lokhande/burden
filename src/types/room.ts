import type { PersonType } from "@/types/person";

export interface ConversationRoom {
  roomId: string;
  personType: PersonType;
  personName: string;
  createdAt: string;
  lastUpdated: string;
}

export interface CreateRoomInput {
  personType: PersonType;
  personName: string;
}
