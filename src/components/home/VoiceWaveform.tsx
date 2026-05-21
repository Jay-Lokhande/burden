"use client";

interface VoiceWaveformProps {
  active: boolean;
  reducedMotion?: boolean;
}

const BAR_COUNT = 7;

export function VoiceWaveform({ active, reducedMotion = false }: VoiceWaveformProps) {
  return (
    <div
      className="flex h-12 items-center justify-center gap-1.5"
      aria-hidden={!active}
      role={active ? "img" : undefined}
      aria-label={active ? "Listening" : undefined}
    >
      {Array.from({ length: BAR_COUNT }).map((_, index) => (
        <span
          key={index}
          className={`w-1 rounded-full bg-[var(--accent-warm)]/60 ${
            active && !reducedMotion ? "voice-wave-bar" : ""
          }`}
          style={{
            height: active ? undefined : 6,
            opacity: active ? 1 : 0.25,
            animationDelay: `${index * 0.08}s`,
          }}
        />
      ))}
    </div>
  );
}
