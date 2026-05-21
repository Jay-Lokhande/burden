"use client";

import { useEffect } from "react";
import { SPEECH_LANGUAGES } from "@/lib/speech-utils";
import type { SpeechLanguageId, SpeechSessionStatus } from "@/types/speech";
import { VoiceWaveform } from "./VoiceWaveform";

interface VoiceListeningModalProps {
  open: boolean;
  status: SpeechSessionStatus;
  languageId: SpeechLanguageId;
  errorMessage: string | null;
  livePreview?: string;
  isSupported: boolean;
  reducedMotion?: boolean;
  onLanguageChange: (id: SpeechLanguageId) => void;
  onStart: () => void;
  onPause: () => void;
  onDone: () => void;
  onCancel: () => void;
}

export function VoiceListeningModal({
  open,
  status,
  languageId,
  errorMessage,
  livePreview = "",
  isSupported,
  reducedMotion = false,
  onLanguageChange,
  onStart,
  onPause,
  onDone,
  onCancel,
}: VoiceListeningModalProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const isListening = status === "listening";
  const isPaused = status === "paused";
  const showPausedMessage = isPaused && !errorMessage;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center p-4 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
        onClick={onCancel}
        aria-label="Close voice input"
      />

      <div className="relative z-10 w-full max-w-md animate-fade-up rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-7 shadow-[0_32px_80px_rgba(0,0,0,0.45)] sm:px-8 sm:py-8">
        <h2
          id="voice-modal-title"
          className="text-center font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)]"
        >
          Say what&apos;s on your mind.
        </h2>

        <p className="mt-2 text-center text-xs text-[var(--text-muted)]">
          Your voice isn&apos;t stored. Works best in Chrome or Edge.
        </p>

        <label className="mt-5 block">
          <span className="mb-2 block text-center text-xs text-[var(--text-muted)]">
            Language
          </span>
          <select
            value={languageId}
            onChange={(e) => onLanguageChange(e.target.value as SpeechLanguageId)}
            disabled={!isSupported || isListening}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--border-focus)] disabled:opacity-50"
          >
            {SPEECH_LANGUAGES.map((lang) => (
              <option key={lang.id} value={lang.id}>
                {lang.label}
              </option>
            ))}
          </select>
        </label>

        <div className="mt-6 flex min-h-[72px] flex-col items-center justify-center">
          {isListening && (
            <p className="mb-3 flex items-center gap-2 text-xs text-[var(--accent-warm)]">
              <span className="voice-listening-dot" aria-hidden />
              Listening…
            </p>
          )}

          <VoiceWaveform active={isListening} reducedMotion={reducedMotion} />

          {showPausedMessage && (
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              Take your time.
            </p>
          )}

          {errorMessage && (
            <p className="mt-4 text-center text-sm leading-relaxed text-[var(--text-secondary)]">
              {errorMessage}
            </p>
          )}

          {status === "unsupported" && !errorMessage && (
            <p className="mt-4 text-center text-sm text-[var(--text-secondary)]">
              Voice input isn&apos;t supported in this browser. You can still type
              your thoughts.
            </p>
          )}

          {livePreview.trim() && (
            <>
              <p className="privacy-hide mt-4 max-h-24 w-full overflow-y-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-left text-sm leading-relaxed text-[var(--text-secondary)]">
                {livePreview}
              </p>
              <p className="privacy-hide-placeholder mt-4 text-center text-sm">
                Live preview hidden in private mode
              </p>
            </>
          )}
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3">
          {!isListening ? (
            <button
              type="button"
              onClick={onStart}
              disabled={!isSupported && status === "unsupported"}
              className="col-span-2 rounded-xl border border-[var(--border-focus)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-all hover:shadow-[0_0_20px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-40 sm:col-span-1"
            >
              Start speaking
            </button>
          ) : (
            <button
              type="button"
              onClick={onPause}
              className="col-span-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)] transition-colors hover:border-[var(--border-focus)] sm:col-span-1"
            >
              Pause
            </button>
          )}

          <button
            type="button"
            onClick={onDone}
            className="rounded-xl border border-[var(--border-focus)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] transition-all hover:shadow-[0_0_20px_var(--accent-glow)]"
          >
            Done
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-[var(--border-subtle)] px-4 py-3 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-secondary)]"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
