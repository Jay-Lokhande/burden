"use client";

import { useEffect, useState } from "react";
import { isValidVentText } from "@/lib/vent-validation";
import type { StoredVent } from "@/types/vent";

interface EditVentModalProps {
  vent: StoredVent | null;
  onClose: () => void;
  onSave: (id: string, text: string, mood?: string) => boolean;
}

export function EditVentModal({ vent, onClose, onSave }: EditVentModalProps) {
  const [text, setText] = useState("");
  const [mood, setMood] = useState("");

  useEffect(() => {
    if (!vent) return;
    setText(vent.text);
    setMood(vent.mood ?? "");
  }, [vent]);

  useEffect(() => {
    if (!vent) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [vent]);

  if (!vent) return null;

  const canSave = isValidVentText(text);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    const saved = onSave(vent.id, text, mood);
    if (saved) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-vent-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close dialog"
      />

      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.5)]"
      >
        <h2
          id="edit-vent-title"
          className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)]"
        >
          Edit thought
        </h2>

        <label className="mt-5 block">
          <span className="sr-only">Thought</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            className="privacy-sensitive vent-textarea w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-[15px] leading-relaxed text-[var(--text-primary)] outline-none transition-all duration-300 focus:border-[var(--border-focus)] focus:shadow-[0_0_24px_var(--accent-glow)]"
            autoFocus
          />
        </label>

        <label className="mt-4 block">
          <span className="mb-2 block text-xs text-[var(--text-muted)]">
            Mood (optional)
          </span>
          <input
            type="text"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            placeholder="heavy, restless, quiet…"
            className="privacy-sensitive w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none transition-all duration-300 placeholder:text-[var(--text-muted)] focus:border-[var(--border-focus)]"
          />
        </label>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border-subtle)] px-5 py-2.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!canSave}
            className="rounded-xl border border-[var(--border-focus)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:shadow-[0_0_20px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
}
