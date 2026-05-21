export function Logo() {
  return (
    <div className="group flex items-center gap-2.5">
      <div
        className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] transition-all duration-500 group-hover:border-[var(--border-focus)] group-hover:shadow-[0_0_24px_var(--accent-glow)]"
        aria-hidden
      >
        <div className="h-2 w-2 rounded-full bg-[var(--accent-warm)] opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
        <div
          className="absolute inset-0 rounded-full border border-[var(--accent-warm)] opacity-0 transition-opacity duration-700 group-hover:opacity-20"
          style={{ transform: "scale(1.15)" }}
        />
      </div>
      <span className="font-[family-name:var(--font-cormorant)] text-lg font-medium tracking-wide text-[var(--text-primary)]">
        kuch
      </span>
    </div>
  );
}
