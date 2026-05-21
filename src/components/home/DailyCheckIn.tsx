"use client";

import { useEffect, useState } from "react";
import {
  getTodayCheckIn,
  saveCheckIn,
} from "@/lib/checkin-storage";
import type { CheckInWeight } from "@/types/checkin";

const WEIGHTS: CheckInWeight[] = [1, 2, 3, 4, 5];

const WEIGHT_LABELS: Record<CheckInWeight, string> = {
  1: "Light",
  2: "Mild",
  3: "Moderate",
  4: "Heavy",
  5: "Very heavy",
};

export function DailyCheckIn() {
  const [todayWeight, setTodayWeight] = useState<CheckInWeight | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const entry = getTodayCheckIn();
    setTodayWeight(entry?.weight ?? null);
    setIsLoaded(true);
  }, []);

  const handleSelect = (weight: CheckInWeight) => {
    saveCheckIn(weight);
    setTodayWeight(weight);
  };

  if (!isLoaded) return null;

  return (
    <section
      className="w-full max-w-2xl opacity-0-start animate-fade-up animation-delay-100"
      style={{ animationFillMode: "forwards" }}
      aria-labelledby="daily-checkin-heading"
    >
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-5 py-5 sm:px-6 sm:py-6">
        <h2
          id="daily-checkin-heading"
          className="font-[family-name:var(--font-cormorant)] text-lg font-medium text-[var(--text-primary)] sm:text-xl"
        >
          Daily check-in
        </h2>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
          How heavy does today feel?
        </p>

        <div
          className="mt-5 flex gap-2"
          role="group"
          aria-label="How heavy does today feel? Scale 1 to 5"
        >
          {WEIGHTS.map((weight) => {
            const isSelected = todayWeight === weight;

            return (
              <button
                key={weight}
                type="button"
                onClick={() => handleSelect(weight)}
                aria-pressed={isSelected}
                aria-label={`${weight} — ${WEIGHT_LABELS[weight]}`}
                className={`flex h-11 flex-1 items-center justify-center rounded-xl border text-sm font-medium transition-all duration-300 ${
                  isSelected
                    ? "border-[var(--border-focus)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-[0_0_20px_var(--accent-glow)]"
                    : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-focus)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {weight}
              </button>
            );
          })}
        </div>

        {todayWeight && (
          <p className="mt-3 text-center text-xs text-[var(--text-muted)] transition-opacity duration-500">
            Today feels {WEIGHT_LABELS[todayWeight].toLowerCase()}
          </p>
        )}
      </div>
    </section>
  );
}
