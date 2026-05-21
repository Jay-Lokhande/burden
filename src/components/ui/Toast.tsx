"use client";

interface ToastProps {
  message: string | null;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-8 left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-3 opacity-0"
      }`}
    >
      <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/95 px-5 py-2.5 text-sm text-[var(--text-primary)] shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-md">
        {message}
      </span>
    </div>
  );
}
