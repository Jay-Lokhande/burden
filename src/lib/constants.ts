export const VENT_PLACEHOLDER = "Type what you can't tell anyone…";

export const SUPPORTIVE_MESSAGE =
  "You don't have to carry everything alone.";

export const MAX_VENT_CHARS = 10000;

export const TOAST_MESSAGES = {
  savedPrivate: "Saved privately",
  savedForLater: "Saved for later",
  updated: "Thought updated",
  deleted: "Removed",
  markedResolved: "Marked as resolved",
  markedUnresolved: "Moved back to active",
} as const;

export const MY_SPACE_EMPTY_MESSAGE = "No thoughts saved yet.";

export const VENT_FILTERS = [
  { id: "all" as const, label: "All" },
  { id: "private" as const, label: "Private" },
  { id: "saved" as const, label: "Saved for later" },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/release-room", label: "Release" },
  { href: "/my-space", label: "My Space" },
] as const;

export const ACTION_BUTTONS = [
  {
    id: "burn",
    icon: "🔥",
    label: "Burn It",
    description: "Release and let go",
    variant: "burn" as const,
  },
  {
    id: "private",
    icon: "🔒",
    label: "Keep Private",
    description: "Save only for yourself",
    variant: "private" as const,
  },
  {
    id: "later",
    icon: "📦",
    label: "Save for Later",
    description: "Come back when ready",
    variant: "later" as const,
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  { step: "01", label: "Choose", description: "Pick who it's for" },
  { step: "02", label: "Speak", description: "Type or say it privately" },
  { step: "03", label: "Release", description: "Burn, save, or let go" },
] as const;
