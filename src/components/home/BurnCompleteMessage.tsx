"use client";

import { BURN_MESSAGES } from "@/lib/burn";

interface BurnCompleteMessageProps {
  visible: boolean;
  calmingMessage: string;
  reducedMotion?: boolean;
}

export function BurnCompleteMessage({
  visible,
  calmingMessage,
  reducedMotion = false,
}: BurnCompleteMessageProps) {
  return (
    <div
      className={`absolute inset-0 z-30 flex flex-col items-center justify-center rounded-2xl bg-[var(--bg-surface)] px-6 text-center transition-all ${
        reducedMotion ? "duration-300" : "duration-700"
      } ${
        visible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
    >
      <p
        className={`font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)] sm:text-3xl ${
          visible && !reducedMotion ? "animate-burn-message-in" : ""
        }`}
        style={visible && !reducedMotion ? { animationFillMode: "forwards" } : undefined}
      >
        {BURN_MESSAGES.title}
      </p>
      <p
        key={calmingMessage}
        className={`mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)] ${
          visible && !reducedMotion ? "animate-burn-calm-in" : ""
        }`}
        style={visible && !reducedMotion ? { animationFillMode: "forwards" } : undefined}
      >
        {calmingMessage}
      </p>
    </div>
  );
}
