"use client";

import { useEffect, useMemo } from "react";
import type { FormattedLetter } from "@/types/letter";
import type { LetterBurnPhase } from "@/hooks/useUnsentLetter";
import { LetterDocument } from "./LetterDocument";

interface UnsentLetterModalProps {
  open: boolean;
  letter: FormattedLetter | null;
  burnPhase: LetterBurnPhase;
  burnMessage: string;
  prefersReducedMotion?: boolean;
  onClose: () => void;
  onSave: () => void;
  onBurn: () => void;
  onExportPdf: () => void;
  onCopy: () => void;
}

export function UnsentLetterModal({
  open,
  letter,
  burnPhase,
  burnMessage,
  prefersReducedMotion = false,
  onClose,
  onSave,
  onBurn,
  onExportPdf,
  onCopy,
}: UnsentLetterModalProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isBurning = burnPhase === "burning" || burnPhase === "complete";

  const burnTitle = useMemo(() => {
    if (burnPhase === "complete") return "It's gone.";
    return "";
  }, [burnPhase]);

  if (!open || !letter) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unsent-letter-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/70 backdrop-blur-md"
        onClick={isBurning ? undefined : onClose}
        aria-label="Close letter"
        disabled={isBurning}
      />

      <div className="letter-modal relative z-10 flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[0_32px_80px_rgba(0,0,0,0.5)] sm:max-h-[90vh] sm:rounded-2xl">
        <header className="shrink-0 border-b border-[var(--border-subtle)] px-5 py-4 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.12em] text-[var(--accent-warm)]/80 uppercase">
                Unsent letter
              </p>
              <h2
                id="unsent-letter-title"
                className="mt-1 font-[family-name:var(--font-cormorant)] text-xl font-medium text-[var(--text-primary)] sm:text-2xl"
              >
                Never to be sent
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Your words, gently formatted — not written by AI.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              disabled={isBurning}
              className="shrink-0 rounded-lg px-2 py-1 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-secondary)] disabled:opacity-40"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </header>

        <div className="relative min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-6 sm:py-8">
          <div
            className={`transition-all duration-700 ${
              isBurning ? "pointer-events-none opacity-0 blur-md" : "opacity-100"
            }`}
          >
            <LetterDocument letter={letter} />
          </div>

          {isBurning && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
              role="status"
              aria-live="polite"
            >
              {burnPhase === "burning" && (
                <div
                  className={`letter-burn-glow h-24 w-24 rounded-full ${
                    prefersReducedMotion ? "" : "animate-gentle-pulse"
                  }`}
                  aria-hidden
                />
              )}
              {burnPhase === "complete" && (
                <>
                  <p className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)]">
                    {burnTitle}
                  </p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
                    {burnMessage}
                  </p>
                </>
              )}
            </div>
          )}
        </div>

        <footer className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-deep)]/40 p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            <button
              type="button"
              onClick={onSave}
              disabled={isBurning}
              className="letter-action-btn col-span-2 sm:col-span-1"
            >
              <span aria-hidden>🔒</span>
              Save privately
            </button>
            <button
              type="button"
              onClick={onBurn}
              disabled={isBurning}
              className="letter-action-btn"
            >
              <span aria-hidden>🔥</span>
              Burn letter
            </button>
            <button
              type="button"
              onClick={onExportPdf}
              disabled={isBurning}
              className="letter-action-btn"
            >
              <span aria-hidden>📄</span>
              Export PDF
            </button>
            <button
              type="button"
              onClick={onCopy}
              disabled={isBurning}
              className="letter-action-btn"
            >
              <span aria-hidden>📋</span>
              Copy text
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
