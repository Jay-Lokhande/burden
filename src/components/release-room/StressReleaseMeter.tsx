"use client";

interface StressReleaseMeterProps {
  level: number;
  moodLabel: string;
}

export function StressReleaseMeter({ level, moodLabel }: StressReleaseMeterProps) {
  const clamped = Math.min(100, Math.max(0, level));

  return (
    <div className="w-full" aria-label={`Stress release meter at ${clamped} percent`}>
      <div className="mb-2 flex items-center justify-between gap-3 text-xs">
        <span className="text-[var(--text-muted)]">Stress release</span>
        <span className="tabular-nums text-[var(--text-secondary)]">
          {clamped}%
        </span>
      </div>
      <div className="release-meter-track h-2 overflow-hidden rounded-full">
        <div
          className="release-meter-fill h-full rounded-full transition-[width] duration-500 ease-out"
          style={{ width: `${clamped}%` }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      <p className="mt-1.5 text-[10px] text-[var(--text-muted)]">
        {moodLabel} · releases lower the meter
      </p>
    </div>
  );
}
