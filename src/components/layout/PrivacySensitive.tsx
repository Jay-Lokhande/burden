"use client";

interface PrivacySensitiveProps {
  children: React.ReactNode;
  /** Fully hide content instead of blur (for previews) */
  hide?: boolean;
  className?: string;
}

export function PrivacySensitive({
  children,
  hide = false,
  className = "",
}: PrivacySensitiveProps) {
  const privacyClass = hide ? "privacy-hide" : "privacy-sensitive";
  return (
    <div className={`${privacyClass} ${className}`.trim()}>{children}</div>
  );
}
