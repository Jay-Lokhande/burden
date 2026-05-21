interface VentSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function VentSearch({ value, onChange }: VentSearchProps) {
  return (
    <div className="relative">
      <svg
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
        />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search your thoughts…"
        className="privacy-sensitive w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3 pr-4 pl-11 text-sm text-[var(--text-primary)] outline-none transition-all duration-300 placeholder:text-[var(--text-muted)] focus:border-[var(--border-focus)] focus:shadow-[0_0_24px_var(--accent-glow)]"
        aria-label="Search vents"
      />
    </div>
  );
}
