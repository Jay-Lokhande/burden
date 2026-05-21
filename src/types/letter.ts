import type { PersonType } from "@/types/person";

export interface FormattedLetter {
  salutation: string;
  body: string;
  signature: string;
  recipient: string;
  plainText: string;
}

export interface UnsentLetter {
  id: string;
  roomId: string;
  recipient: string;
  body: string;
  personType: PersonType;
  personName: string;
  sourceVentId?: string;
  createdAt: string;
}

export interface SaveLetterInput {
  roomId: string;
  recipient: string;
  body: string;
  personType: PersonType;
  personName: string;
  sourceVentId?: string;
}
