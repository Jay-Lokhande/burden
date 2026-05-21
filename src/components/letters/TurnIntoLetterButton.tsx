"use client";

interface TurnIntoLetterButtonProps {
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  compact?: boolean;
}

export function TurnIntoLetterButton({
  onClick,
  disabled = false,
  className = "",
  compact = false,
}: TurnIntoLetterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--border-focus)] hover:text-[var(--text-primary)] hover:shadow-[0_0_20px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-40 ${
        compact ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm"
      } ${className}`.trim()}
    >
      <span aria-hidden>✉️</span>
      <span>{compact ? "Letter" : "Turn into Letter"}</span>
    </button>
  );
}
