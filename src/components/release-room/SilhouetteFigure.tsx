"use client";

import type { SilhouetteType } from "@/types/release-room";

interface SilhouetteFigureProps {
  type: SilhouetteType;
  className?: string;
  tapped?: boolean;
  strongTap?: boolean;
}

export function SilhouetteFigure({
  type,
  className = "",
  tapped = false,
  strongTap = false,
}: SilhouetteFigureProps) {
  const paths = SILHOUETTE_PATHS[type];

  return (
    <svg
      viewBox="0 0 120 280"
      className={`release-silhouette ${tapped ? (strongTap ? "release-silhouette-tapped-strong" : "release-silhouette-tapped") : ""} ${className}`.trim()}
      aria-hidden
    >
      <defs>
        <linearGradient id="silhouette-fill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(196, 168, 130, 0.22)" />
          <stop offset="100%" stopColor="rgba(120, 110, 100, 0.08)" />
        </linearGradient>
        <filter id="silhouette-glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d={paths}
        fill="url(#silhouette-fill)"
        stroke="rgba(196, 168, 130, 0.35)"
        strokeWidth="1.2"
        filter="url(#silhouette-glow)"
      />
    </svg>
  );
}

/** Abstract silhouettes — no facial features, symbolic only */
const SILHOUETTE_PATHS: Record<SilhouetteType, string> = {
  male: `
    M 60 28
    C 48 28, 40 38, 40 50
    C 40 58, 44 64, 48 68
    L 38 72
    C 28 76, 22 88, 24 100
    L 28 130
    C 30 150, 26 170, 32 195
    L 36 240
    C 38 255, 48 268, 60 272
    C 72 268, 82 255, 84 240
    L 88 195
    C 94 170, 90 150, 92 130
    L 96 100
    C 98 88, 92 76, 82 72
    L 72 68
    C 76 64, 80 58, 80 50
    C 80 38, 72 28, 60 28
    Z
    M 48 68
    L 72 68
    L 76 95
    L 44 95
    Z
  `,
  female: `
    M 60 26
    C 50 26, 42 36, 42 48
    C 42 56, 46 62, 50 66
    L 44 70
    C 34 78, 30 92, 32 108
    L 36 125
    C 32 140, 28 155, 34 175
    L 42 210
    C 46 235, 52 255, 60 260
    C 68 255, 74 235, 78 210
    L 86 175
    C 92 155, 88 140, 84 125
    L 88 108
    C 90 92, 86 78, 76 70
    L 70 66
    C 74 62, 78 56, 78 48
    C 78 36, 70 26, 60 26
    Z
  `,
  neutral: `
    M 60 30
    C 52 30, 44 38, 44 50
    C 44 58, 48 64, 52 68
    L 46 72
    C 36 78, 32 92, 34 108
    L 38 135
    C 36 160, 38 185, 42 210
    L 46 245
    C 48 262, 54 270, 60 272
    C 66 270, 72 262, 74 245
    L 78 210
    C 82 185, 84 160, 82 135
    L 86 108
    C 88 92, 84 78, 74 72
    L 68 68
    C 72 64, 76 58, 76 50
    C 76 38, 68 30, 60 30
    Z
  `,
};
