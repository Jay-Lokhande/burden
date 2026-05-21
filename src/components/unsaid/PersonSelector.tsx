"use client";

import { PERSON_OPTIONS } from "@/lib/person";
import type { PersonType } from "@/types/person";

interface PersonSelectorProps {
  onSelect: (type: PersonType) => void;
  title?: string;
  subtitle?: string;
}

export function PersonSelector({
  onSelect,
  title = "Choose who this is for",
  subtitle = "Private spaces for what you need to say.",
}: PersonSelectorProps) {
  return (
    <section aria-labelledby="person-select-heading">
      <p className="text-center text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase">
        Unsaid conversations
      </p>
      <h2
        id="person-select-heading"
        className="mt-3 text-center font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)] sm:text-3xl"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-center text-sm text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {PERSON_OPTIONS.map((option, index) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            className="group opacity-0-start animate-fade-up flex flex-col items-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-4 text-left transition-all duration-300 hover:border-[var(--border-focus)] hover:bg-[var(--bg-elevated)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)] active:scale-[0.98] sm:px-5 sm:py-5"
            style={{
              animationDelay: `${index * 40}ms`,
              animationFillMode: "forwards",
            }}
          >
            <span className="font-[family-name:var(--font-cormorant)] text-lg font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-warm)]">
              {option.label}
            </span>
            <span className="mt-1.5 text-xs text-[var(--text-muted)]">
              {option.hint}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
