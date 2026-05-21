"use client";

import { SUPPORTIVE_MESSAGE } from "@/lib/constants";

interface SupportiveTextProps {
  visible: boolean;
}

export function SupportiveText({ visible }: SupportiveTextProps) {
  return (
    <p
      className={`text-center text-sm text-[var(--text-secondary)] transition-all duration-700 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0"
      }`}
      aria-live="polite"
    >
      {SUPPORTIVE_MESSAGE}
    </p>
  );
}
