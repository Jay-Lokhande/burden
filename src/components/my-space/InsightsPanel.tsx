"use client";

import { useEffect, useState } from "react";
import { generateInsights, type Insight } from "@/lib/insights";

export function InsightsPanel() {
  const [insights, setInsights] = useState<Insight[]>([]);

  useEffect(() => {
    setInsights(generateInsights());
  }, []);

  if (insights.length === 0) return null;

  return (
    <section
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 px-5 py-5 sm:px-6"
      aria-labelledby="insights-heading"
    >
      <h2
        id="insights-heading"
        className="font-[family-name:var(--font-cormorant)] text-lg font-medium text-[var(--text-primary)]"
      >
        Patterns
      </h2>
      <p className="mt-1 text-xs text-[var(--text-muted)]">
        Simple notes from your saved thoughts — no AI.
      </p>

      <ul className="mt-4 space-y-3">
        {insights.map((insight, index) => (
          <li
            key={insight.id}
            className="privacy-sensitive flex gap-3 text-sm text-[var(--text-secondary)] opacity-0-start animate-fade-up"
            style={{
              animationDelay: `${index * 80}ms`,
              animationFillMode: "forwards",
            }}
          >
            <span
              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-warm)] opacity-60"
              aria-hidden
            />
            {insight.text}
          </li>
        ))}
      </ul>
    </section>
  );
}
