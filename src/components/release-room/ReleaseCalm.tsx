"use client";

import Link from "next/link";
import { CALM_MESSAGE } from "@/lib/release-room";

interface ReleaseCalmProps {
  name: string;
  reducedMotion?: boolean;
  onStartAgain: () => void;
}

export function ReleaseCalm({
  name,
  reducedMotion = false,
  onStartAgain,
}: ReleaseCalmProps) {
  return (
    <section
      className={`release-calm mx-auto flex min-h-[60vh] w-full max-w-lg flex-col items-center justify-center px-6 text-center ${
        reducedMotion ? "" : "release-calm-enter"
      }`}
      aria-live="polite"
    >
      <div
        className="release-calm-orb h-32 w-32 rounded-full"
        aria-hidden
      />
      <p className="mt-10 font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
        {CALM_MESSAGE}
      </p>
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
        You gave some of the weight a place to go. Nothing here was sent to{" "}
        <span className="privacy-sensitive text-[var(--accent-warm)]">
          {name}
        </span>
        — only released inside you.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-xl border border-[var(--border-focus)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-all hover:shadow-[0_0_20px_var(--accent-glow)]"
        >
          Return home
        </Link>
        <button
          type="button"
          onClick={onStartAgain}
          className="rounded-xl border border-[var(--border-subtle)] px-6 py-3 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          Sit here again
        </button>
      </div>
    </section>
  );
}
