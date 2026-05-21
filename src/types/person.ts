export type PersonType =
  | "boss"
  | "parent"
  | "partner"
  | "friend"
  | "teacher"
  | "colleague"
  | "stranger"
  | "myself"
  | "custom";

export interface PersonSelection {
  personType: PersonType;
  personName: string;
}
