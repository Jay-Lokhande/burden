"use client";

import { usePrivacyMode } from "@/contexts/PrivacyModeContext";

export function PrivacyModeControls() {
  const { isPrivateMode, isReady, togglePrivateMode, quickExit } = usePrivacyMode();

  if (!isReady) {
    return (
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="h-9 w-24 rounded-full bg-[var(--bg-surface)] opacity-50" />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <button
        type="button"
        onClick={quickExit}
        className="rounded-full border border-[var(--border-subtle)] px-2.5 py-2 text-xs text-[var(--text-muted)] transition-all duration-300 hover:border-[var(--border-focus)] hover:text-[var(--text-secondary)] sm:px-3"
        title="Open Google in a new tab"
      >
        Quick exit
      </button>

      <button
        type="button"
        onClick={togglePrivateMode}
        aria-pressed={isPrivateMode}
        aria-label={
          isPrivateMode ? "Disable private mode" : "Enable private mode"
        }
        title={isPrivateMode ? "Private mode on (Esc)" : "Private mode off (Esc)"}
        className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-medium transition-all duration-300 sm:px-4 ${
          isPrivateMode
            ? "border-[var(--border-focus)] bg-[var(--bg-elevated)] text-[var(--accent-warm)] shadow-[0_0_20px_var(--accent-glow)]"
            : "border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-focus)] hover:text-[var(--text-primary)]"
        }`}
      >
        <span aria-hidden>🔒</span>
        <span className="hidden sm:inline">Private Mode</span>
        <span className="sm:hidden">Private</span>
      </button>
    </div>
  );
}
