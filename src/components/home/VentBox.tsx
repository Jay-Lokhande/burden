"use client";

import { useCallback, useEffect, useRef } from "react";
import { MAX_VENT_CHARS, VENT_PLACEHOLDER } from "@/lib/constants";

interface VentBoxProps {
  value: string;
  onChange: (value: string) => void;
  charCount: number;
}

export function VentBox({ value, onChange, charCount }: VentBoxProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isNearLimit = charCount > MAX_VENT_CHARS * 0.9;

  const adjustHeight = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(180, el.scrollHeight)}px`;
  }, []);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const next = e.target.value.slice(0, MAX_VENT_CHARS);
    onChange(next);
  };

  return (
    <div className="group relative w-full">
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-focus-within:opacity-100"
        style={{
          background:
            "linear-gradient(135deg, var(--border-focus), transparent 50%, var(--border-subtle))",
        }}
        aria-hidden
      />
      <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-all duration-500 group-focus-within:border-[var(--border-focus)] group-focus-within:bg-[var(--bg-elevated)] group-focus-within:shadow-[0_0_40px_var(--accent-glow)]">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          placeholder={VENT_PLACEHOLDER}
          rows={6}
          className="vent-textarea w-full resize-none bg-transparent px-5 py-5 text-[15px] leading-relaxed text-[var(--text-primary)] outline-none sm:px-6 sm:py-6 sm:text-base"
          aria-label="Write what's on your mind"
        />
        <div className="flex items-center justify-end border-t border-[var(--border-subtle)] px-5 py-3 sm:px-6">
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
