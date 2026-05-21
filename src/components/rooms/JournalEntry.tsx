"use client";

import { formatVentDate, getVentPreview } from "@/lib/vent-archive";
import { TurnIntoLetterButton } from "@/components/letters/TurnIntoLetterButton";
import type { StoredVent } from "@/types/vent";

interface JournalEntryProps {
  vent: StoredVent;
  onTurnIntoLetter?: (vent: StoredVent) => void;
}

export function JournalEntry({ vent, onTurnIntoLetter }: JournalEntryProps) {
  return (
    <article className="relative border-l border-[var(--border-subtle)] pl-5 sm:pl-6">
      <time
        dateTime={vent.createdAt}
        className="text-xs tracking-wide text-[var(--text-muted)]"
      >
        {formatVentDate(vent.createdAt)}
      </time>
      <p className="privacy-sensitive mt-3 font-[family-name:var(--font-cormorant)] text-lg leading-relaxed text-[var(--text-primary)] sm:text-xl">
        {getVentPreview(vent.text, 500)}
      </p>
      {vent.resolved && (
        <span className="mt-2 inline-block text-xs text-[var(--text-muted)]">
          Released
        </span>
      )}
      {onTurnIntoLetter && (
        <div className="mt-4">
          <TurnIntoLetterButton
            compact
            onClick={() => onTurnIntoLetter(vent)}
          />
        </div>
      )}
    </article>
  );
}
