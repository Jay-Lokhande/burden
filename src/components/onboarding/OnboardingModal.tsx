"use client";

import { useEffect } from "react";

interface OnboardingModalProps {
  onComplete: () => void;
}

export function OnboardingModal({ onComplete }: OnboardingModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={onComplete}
        aria-label="Close onboarding"
      />

      <div className="relative z-10 w-full max-w-md animate-fade-up rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-8 py-10 text-center shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
        <h2
          id="onboarding-title"
          className="font-[family-name:var(--font-cormorant)] text-2xl font-medium leading-snug text-[var(--text-primary)] sm:text-3xl"
        >
          This space is private.
        </h2>

        <div className="mt-6 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p>No feed.</p>
          <p>No judgment.</p>
          <p>No advice.</p>
        </div>

        <p className="mt-6 text-sm text-[var(--text-muted)]">
          Just somewhere to let things go.
        </p>

        <button
          type="button"
          onClick={onComplete}
          className="mt-8 w-full rounded-xl border border-[var(--border-focus)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:shadow-[0_0_24px_var(--accent-glow)]"
        >
          I understand
        </button>
      </div>
    </div>
  );
}
