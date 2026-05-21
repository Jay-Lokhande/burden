"use client";

import { useState } from "react";
import {
  MOOD_OPTIONS,
  NAME_SUGGESTIONS,
  SILHOUETTE_OPTIONS,
} from "@/lib/release-room";
import type {
  EmotionalMood,
  ReleaseRoomSession,
  SilhouetteType,
} from "@/types/release-room";
import { SilhouetteFigure } from "./SilhouetteFigure";

interface ReleaseSetupProps {
  initialSilhouette?: SilhouetteType;
  initialName?: string;
  initialMood?: EmotionalMood;
  onBegin: (session: ReleaseRoomSession) => void;
}

export function ReleaseSetup({
  initialSilhouette = "neutral",
  initialName = "",
  initialMood = "frustrated",
  onBegin,
}: ReleaseSetupProps) {
  const [silhouette, setSilhouette] = useState<SilhouetteType>(initialSilhouette);
  const [name, setName] = useState(initialName);
  const [mood, setMood] = useState<EmotionalMood>(initialMood);
  const canBegin = name.trim().length > 0;

  return (
    <section className="mx-auto w-full max-w-lg">
      <header className="text-center">
        <p className="text-xs tracking-[0.15em] text-[var(--accent-warm)]/80 uppercase">
          Release room
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-cormorant)] text-3xl font-medium text-[var(--text-primary)] sm:text-4xl">
          A private space to let go
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          Abstract forms only — no faces, no injuries, no real harm. Symbolic
          release stays on this device.
        </p>
      </header>

      <div className="mt-10">
        <p className="mb-3 text-center text-xs text-[var(--text-muted)]">
          How are you feeling?
        </p>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {MOOD_OPTIONS.map((option) => {
            const selected = mood === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setMood(option.id)}
                className={`rounded-2xl border px-3 py-3 text-left transition-all duration-300 ${
                  selected
                    ? "border-[var(--border-focus)] bg-[var(--bg-elevated)] shadow-[0_0_20px_var(--accent-glow)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-focus)]"
                } ${option.id === "angry" ? "release-mood-angry" : ""}`}
                aria-pressed={selected}
              >
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  {option.label}
                </span>
                <span className="mt-0.5 block text-[10px] text-[var(--text-muted)] sm:text-xs">
                  {option.description}
                </span>
              </button>
            );
          })}
        </div>
        {mood === "angry" && (
          <p className="mt-3 text-center text-[10px] leading-relaxed text-[var(--text-muted)]">
            Angry mode offers stronger symbolic tools — still abstract, never
            violent.
          </p>
        )}
      </div>

      <div className="mt-10">
        <p className="mb-3 text-center text-xs text-[var(--text-muted)]">
          Choose a symbolic form
        </p>
        <div className="grid grid-cols-3 gap-3">
          {SILHOUETTE_OPTIONS.map((option) => {
            const selected = silhouette === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSilhouette(option.id)}
                className={`release-setup-option flex flex-col items-center rounded-2xl border px-2 py-4 transition-all duration-300 ${
                  selected
                    ? "border-[var(--border-focus)] bg-[var(--bg-elevated)] shadow-[0_0_24px_var(--accent-glow)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-focus)]"
                }`}
                aria-pressed={selected}
              >
                <SilhouetteFigure
                  type={option.id}
                  className="h-24 w-auto opacity-80"
                />
                <span className="mt-2 text-[10px] font-medium text-[var(--text-secondary)] sm:text-xs">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8">
        <label htmlFor="release-name" className="sr-only">
          Name this form represents
        </label>
        <input
          id="release-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Boss, Dad, Priya, Myself…"
          className="privacy-sensitive w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 text-center text-[15px] text-[var(--text-primary)] outline-none transition-all duration-300 placeholder:text-[var(--text-muted)] focus:border-[var(--border-focus)] focus:shadow-[0_0_24px_var(--accent-glow)]"
        />
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {NAME_SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => setName(suggestion)}
              className="rounded-full border border-[var(--border-subtle)] px-3 py-1 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-focus)] hover:text-[var(--text-secondary)]"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center text-[10px] text-[var(--text-muted)]">
        Sessions last up to 90 seconds
      </p>

      <button
        type="button"
        onClick={() =>
          onBegin({ silhouette, name: name.trim(), mood })
        }
        disabled={!canBegin}
        className="mt-4 w-full rounded-xl border border-[var(--border-focus)] bg-[var(--bg-surface)] py-4 text-sm font-medium text-[var(--text-primary)] transition-all duration-300 hover:shadow-[0_0_28px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Enter the room
      </button>
    </section>
  );
}
