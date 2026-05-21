import type { PersonSelection, PersonType } from "@/types/person";

export interface PersonOption {
  id: PersonType;
  label: string;
  defaultName: string;
  hint: string;
}

export const PERSON_OPTIONS: PersonOption[] = [
  { id: "boss", label: "Boss", defaultName: "Boss", hint: "Work tension" },
  { id: "parent", label: "Parent", defaultName: "Parent", hint: "Family weight" },
  { id: "partner", label: "Partner / Ex", defaultName: "Partner", hint: "Love & loss" },
  { id: "friend", label: "Friend", defaultName: "Friend", hint: "Closeness & hurt" },
  { id: "teacher", label: "Teacher", defaultName: "Teacher", hint: "Authority & expectation" },
  { id: "colleague", label: "Colleague", defaultName: "Colleague", hint: "Shared space" },
  { id: "stranger", label: "Stranger", defaultName: "Stranger", hint: "A moment that stayed" },
  { id: "myself", label: "Myself", defaultName: "Myself", hint: "Inward words" },
  { id: "custom", label: "Custom", defaultName: "", hint: "Someone else" },
];

const PERSON_TYPE_LABELS: Record<PersonType, string> = {
  boss: "Boss",
  parent: "Parent",
  partner: "Partner / Ex",
  friend: "Friend",
  teacher: "Teacher",
  colleague: "Colleague",
  stranger: "Stranger",
  myself: "Myself",
  custom: "Custom",
};

export function getPersonOption(type: PersonType): PersonOption {
  return PERSON_OPTIONS.find((option) => option.id === type) ?? PERSON_OPTIONS[0];
}

export function getPersonTypeLabel(type: PersonType): string {
  return PERSON_TYPE_LABELS[type];
}

/** Emotional writing prompt shown inside a conversation room */
export function getRoomPrompt(person: PersonSelection): string {
  const name = person.personName.trim() || getPersonTypeLabel(person.personType);

  switch (person.personType) {
    case "boss":
      return "What do you wish you could say today?";
    case "parent":
      return "What's been difficult to say?";
    case "partner":
      return `What do you wish you could tell ${name} today?`;
    case "friend":
      return `What's been on your mind about ${name}?`;
    case "teacher":
      return `What do you wish you could say to ${name}?`;
    case "colleague":
      return `What do you wish you could tell ${name}?`;
    case "stranger":
      return `What do you want to say to ${name}?`;
    case "myself":
      return "What are you holding inside?";
    case "custom":
      return `What do you want to say to ${name}?`;
    default:
      return `What do you want to say to ${name}?`;
  }
}

export function getVentHeading(person: PersonSelection): string {
  const name = person.personName.trim() || getPersonTypeLabel(person.personType);

  switch (person.personType) {
    case "boss":
      return `What do you wish you could tell ${name}?`;
    case "parent":
      return "Say what's been hard to say.";
    case "partner":
      return `What do you wish you could tell ${name}?`;
    case "friend":
      return `What do you wish you could tell ${name}?`;
    case "teacher":
      return `What do you wish you could tell ${name}?`;
    case "colleague":
      return `What do you wish you could tell ${name}?`;
    case "stranger":
      return `What do you want to say to ${name}?`;
    case "myself":
      return "What are you holding against yourself?";
    case "custom":
      return `What do you want to say to ${name}?`;
    default:
      return `What do you want to say to ${name}?`;
  }
}

export function getPersonRecipientLine(person: PersonSelection): string {
  const name = person.personName.trim();
  if (person.personType === "myself") return "To: Myself";
  return `To: ${name || getPersonTypeLabel(person.personType)}`;
}

export function getStoredPersonDisplay(vent: {
  personType?: PersonType;
  personName?: string;
}): string | null {
  if (!vent.personType) return null;
  if (vent.personType === "myself") return "Myself";
  return vent.personName?.trim() || getPersonTypeLabel(vent.personType);
}

export function getStoredPersonCategory(vent: {
  personType?: PersonType;
}): string | null {
  if (!vent.personType) return null;
  return getPersonTypeLabel(vent.personType);
}
