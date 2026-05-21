"use client";

import type { ActionButtonVariant } from "@/types/vent";

interface ActionButtonProps {
  icon: string;
  label: string;
  description: string;
  variant: ActionButtonVariant;
  disabled?: boolean;
  onClick: () => void;
}

const variantStyles: Record<
  ActionButtonVariant,
  {
    base: string;
    hover: string;
    icon: string;
  }
> = {
  burn: {
    base: "border-[rgba(180,120,80,0.2)] bg-[rgba(180,100,60,0.06)]",
    hover:
      "hover:border-[rgba(200,140,90,0.35)] hover:bg-[rgba(200,120,70,0.1)] hover:shadow-[0_8px_32px_rgba(180,100,60,0.12)]",
    icon: "group-hover:scale-110",
  },
  private: {
    base: "border-[rgba(100,120,140,0.2)] bg-[rgba(80,100,120,0.06)]",
    hover:
      "hover:border-[rgba(120,145,165,0.35)] hover:bg-[rgba(90,115,135,0.1)] hover:shadow-[0_8px_32px_rgba(80,110,130,0.1)]",
    icon: "group-hover:scale-105",
  },
  later: {
    base: "border-[rgba(110,130,110,0.2)] bg-[rgba(90,115,90,0.06)]",
    hover:
      "hover:border-[rgba(130,155,130,0.35)] hover:bg-[rgba(100,125,100,0.1)] hover:shadow-[0_8px_32px_rgba(90,120,90,0.1)]",
    icon: "group-hover:scale-105",
  },
};

export function ActionButton({
  icon,
  label,
  description,
  variant,
  disabled = false,
  onClick,
}: ActionButtonProps) {
  const styles = variantStyles[variant];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`group relative flex w-full flex-col items-start gap-3 rounded-2xl border px-5 py-5 text-left transition-all duration-300 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 sm:px-6 sm:py-6 ${styles.base} ${styles.hover} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-warm)]/40`}
    >
      <span
        className={`text-2xl transition-transform duration-300 ease-out ${styles.icon}`}
        aria-hidden
      >
        {icon}
      </span>
      <span className="block w-full">
        <span className="block text-[15px] font-medium text-[var(--text-primary)] sm:text-base">
          {label}
        </span>
        <span className="mt-1 block text-sm text-[var(--text-secondary)]">
          {description}
        </span>
      </span>
      <span
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.03), transparent 70%)",
        }}
        aria-hidden
      />
    </button>
  );
}
