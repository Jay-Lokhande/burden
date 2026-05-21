"use client";

import { useEffect, useState } from "react";
import {
  getAverageWeightLast7Days,
  getLast7DaysTrend,
} from "@/lib/checkin-storage";
import type { CheckInTrendPoint } from "@/types/checkin";

export function CheckInTrend() {
  const [trend, setTrend] = useState<CheckInTrendPoint[]>([]);
  const [average, setAverage] = useState<number | null>(null);

  useEffect(() => {
    setTrend(getLast7DaysTrend());
    setAverage(getAverageWeightLast7Days());
  }, []);

  const hasData = trend.some((point) => point.weight !== undefined);
  if (!hasData) return null;

  return (
    <section
      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 px-5 py-5 sm:px-6"
      aria-labelledby="checkin-trend-heading"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id="checkin-trend-heading"
          className="font-[family-name:var(--font-cormorant)] text-lg font-medium text-[var(--text-primary)]"
        >
          How the week has felt
        </h2>
        {average !== null && (
          <span className="text-xs text-[var(--text-muted)]">
            avg {average.toFixed(1)}/5
          </span>
        )}
      </div>

      <div className="mt-5 flex items-end justify-between gap-2">
        {trend.map((point) => {
          const height = point.weight ? (point.weight / 5) * 100 : 8;

          return (
            <div
              key={point.date}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div
                className="flex h-16 w-full items-end justify-center"
                title={
                  point.weight
                    ? `${point.label}: ${point.weight}/5`
                    : `${point.label}: no entry`
                }
              >
                <div
                  className={`w-full max-w-[28px] rounded-t-md transition-all duration-500 ${
                    point.weight
                      ? "bg-[var(--accent-warm)]/50"
                      : "bg-[var(--border-subtle)]"
                  }`}
                  style={{ height: `${height}%`, minHeight: point.weight ? 6 : 4 }}
                />
              </div>
              <span className="text-[10px] text-[var(--text-muted)]">
                {point.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
