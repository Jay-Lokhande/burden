"use client";

import { useState } from "react";
import { getPersonOption, getPersonTypeLabel } from "@/lib/person";
import type { PersonType } from "@/types/person";

interface PersonNameStepProps {
  personType: PersonType;
  initialName: string;
  onBack: () => void;
  onContinue: (name: string) => void;
}

export function PersonNameStep({
  personType,
  initialName,
  onBack,
  onContinue,
}: PersonNameStepProps) {
  const [name, setName] = useState(initialName);
  const option = getPersonOption(personType);
  const canContinue = name.trim().length > 0;

  return (
    <section
      className="mx-auto w-full max-w-md"
      aria-labelledby="person-name-heading"
    >
      <p className="text-center text-xs text-[var(--text-muted)]">
        {getPersonTypeLabel(personType)}
      </p>
      <h2
        id="person-name-heading"
        className="mt-3 text-center font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)] sm:text-3xl"
      >
        What should we call them?
      </h2>

      <div className="mt-8">
        <label htmlFor="person-name" className="sr-only">
          Name for this person
        </label>
        <input
          id="person-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && canContinue) onContinue(name.trim());
          }}
          placeholder="Boss, Dad, Priya, My manager…"
          autoFocus
          className="privacy-sensitive w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 text-[15px] text-[var(--text-primary)] outline-none transition-all duration-300 placeholder:text-[var(--text-muted)] focus:border-[var(--border-focus)] focus:shadow-[0_0_24px_var(--accent-glow)]"
        />
        {personType !== "custom" && (
          <p className="mt-3 text-center text-xs text-[var(--text-muted)]">
            Suggested: {option.defaultName}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="rounded-xl border border-[var(--border-subtle)] px-5 py-3 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-secondary)]"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => onContinue(name.trim())}
          disabled={!canContinue}
          className="rounded-xl border border-[var(--border-focus)] bg-[var(--bg-surface)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-all hover:shadow-[0_0_20px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Continue
        </button>
      </div>
    </section>
  );
}
