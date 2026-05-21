"use client";

import Link from "next/link";
import { usePrivacyMode } from "@/contexts/PrivacyModeContext";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { PrivacyModeControls } from "./PrivacyModeControls";

export function Navbar() {
  const { isPrivateMode, isReady } = usePrivacyMode();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-deep)]/80 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6 sm:px-8"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="shrink-0 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-warm)]/50"
        >
          <Logo />
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <NavLinks />
          <PrivacyModeControls />
        </div>
      </nav>

      {isReady && isPrivateMode && (
        <div
          className="privacy-banner border-t border-[var(--border-subtle)] py-2 text-center text-xs text-[var(--text-muted)]"
          role="status"
        >
          Private mode on — content hidden. Press{" "}
          <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-sans text-[10px] text-[var(--text-secondary)]">
            Esc
          </kbd>{" "}
          to show again.
        </div>
      )}
    </header>
  );
}
