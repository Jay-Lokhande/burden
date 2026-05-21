"use client";

import { VENT_FILTERS } from "@/lib/constants";
import type { VentFilter } from "@/types/vent";

interface VentFiltersProps {
  active: VentFilter;
  onChange: (filter: VentFilter) => void;
}

export function VentFilters({ active, onChange }: VentFiltersProps) {
  return (
    <div
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Filter vents"
    >
      {VENT_FILTERS.map((item) => {
        const isActive = active === item.id;

        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
              isActive
                ? "border-[var(--border-focus)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-[0_0_20px_var(--accent-glow)]"
                : "border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-focus)] hover:text-[var(--text-primary)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
