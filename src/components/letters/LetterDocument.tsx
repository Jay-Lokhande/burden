"use client";

import type { FormattedLetter } from "@/types/letter";

interface LetterDocumentProps {
  letter: FormattedLetter;
  className?: string;
}

export function LetterDocument({ letter, className = "" }: LetterDocumentProps) {
  return (
    <article
      className={`letter-document privacy-sensitive ${className}`.trim()}
      aria-label={`Unsent letter to ${letter.recipient}`}
    >
      <p className="letter-salutation">{letter.salutation}</p>
      <div className="letter-body">{letter.body}</div>
      <p className="letter-signature">{letter.signature}</p>
      <p className="letter-footnote">Never sent · Only your words</p>
    </article>
  );
}
