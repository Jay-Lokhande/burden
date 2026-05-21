"use client";

import { useCallback, useEffect, useRef } from "react";
import { BURN_TIMING } from "@/lib/burn";
import { MAX_VENT_CHARS, VENT_PLACEHOLDER } from "@/lib/constants";
import type { BurnPhase } from "@/hooks/useVentExperience";
import { BurnCompleteMessage } from "./BurnCompleteMessage";
import { BurnParticles } from "./BurnParticles";
import { VoiceInput } from "./VoiceInput";

interface BurnVentBoxProps {
  value: string;
  onChange: (value: string) => void;
  charCount: number;
  burnPhase: BurnPhase;
  burnSnapshot: string;
  burnCalmingMessage: string;
  prefersReducedMotion: boolean;
  onVoiceUsed?: () => void;
}

export function BurnVentBox({
  value,
  onChange,
  charCount,
  burnPhase,
  burnSnapshot,
  burnCalmingMessage,
  prefersReducedMotion,
  onVoiceUsed,
}: BurnVentBoxProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(180, el.scrollHeight)}px`;
  }, []);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  const isBurning = burnPhase === "burning";
  const isComplete = burnPhase === "complete";
  const showDissolve = isBurning && burnSnapshot.length > 0;
  const isNearLimit = charCount > MAX_VENT_CHARS * 0.9;

  const animationMs = prefersReducedMotion
    ? BURN_TIMING.reducedAnimationMs
    : BURN_TIMING.animationMs;

  return (
    <div className="group relative w-full">
      <div
        className={`pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-700 ${
          isBurning ? "opacity-100" : "opacity-0 group-focus-within:opacity-100"
        }`}
        style={{
          background: isBurning
            ? "radial-gradient(ellipse at 50% 80%, rgba(196,168,130,0.08), transparent 65%)"
            : "linear-gradient(135deg, var(--border-focus), transparent 50%, var(--border-subtle))",
        }}
        aria-hidden
      />

      <div
        className={`relative overflow-hidden rounded-2xl border bg-[var(--bg-surface)] transition-all duration-700 ${
          isBurning
            ? "border-[rgba(196,168,130,0.2)] shadow-[0_0_48px_var(--accent-glow)]"
            : "border-[var(--border-subtle)] group-focus-within:border-[var(--border-focus)] group-focus-within:bg-[var(--bg-elevated)] group-focus-within:shadow-[0_0_40px_var(--accent-glow)]"
        }`}
      >
        {!prefersReducedMotion && (
          <BurnParticles active={isBurning} durationMs={animationMs} />
        )}

        <div className="relative min-h-[180px]">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) =>
              onChange(e.target.value.slice(0, MAX_VENT_CHARS))
            }
            placeholder={isComplete ? "" : VENT_PLACEHOLDER}
            rows={6}
            disabled={isBurning || isComplete}
            className={`privacy-sensitive vent-textarea relative z-10 w-full resize-none bg-transparent px-5 py-5 pr-14 pb-14 text-[15px] leading-relaxed text-[var(--text-primary)] outline-none transition-opacity sm:px-6 sm:py-6 sm:pr-16 sm:pb-16 sm:text-base ${
              showDissolve || isComplete
                ? "pointer-events-none opacity-0"
                : "opacity-100"
            }`}
            aria-label="Write what's on your mind"
          />

          {showDissolve && (
            <div
              className={`burn-dissolve-layer absolute inset-0 z-[15] overflow-hidden px-5 py-5 sm:px-6 sm:py-6 ${
                prefersReducedMotion
                  ? "burn-dissolve-reduced"
                  : "burn-dissolve-full"
              }`}
              aria-hidden
            >
              <p className="privacy-sensitive whitespace-pre-wrap text-[15px] leading-relaxed text-[var(--text-primary)] sm:text-base">
                {burnSnapshot}
              </p>
            </div>
          )}

          <BurnCompleteMessage
            visible={isComplete}
            calmingMessage={burnCalmingMessage}
            reducedMotion={prefersReducedMotion}
          />

          {!showDissolve && !isComplete && (
            <VoiceInput
              value={value}
              onChange={onChange}
              disabled={isBurning}
              reducedMotion={prefersReducedMotion}
              onVoiceUsed={onVoiceUsed}
            />
          )}
        </div>

        <div
          className={`relative z-10 flex items-center justify-end border-t border-[var(--border-subtle)] px-5 py-3 transition-opacity duration-500 sm:px-6 ${
            isBurning || isComplete ? "opacity-0" : "opacity-100"
          }`}
        >
          <span
            className={`text-xs tabular-nums transition-colors duration-300 ${
              isNearLimit
                ? "text-[var(--accent-warm)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            {charCount.toLocaleString()}
            <span className="text-[var(--text-muted)]">
              {" "}
              / {MAX_VENT_CHARS.toLocaleString()}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
