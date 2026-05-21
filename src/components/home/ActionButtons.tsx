"use client";

import { ACTION_BUTTONS } from "@/lib/constants";
import type { VentActionId } from "@/types/vent";
import { ActionButton } from "./ActionButton";

interface ActionButtonsProps {
  disabled?: boolean;
  onAction: (id: VentActionId) => void;
}

export function ActionButtons({ disabled, onAction }: ActionButtonsProps) {
  return (
    <div className="grid w-full gap-3 sm:grid-cols-3 sm:gap-4">
      {ACTION_BUTTONS.map((button, index) => (
        <div
          key={button.id}
          className="opacity-0-start animate-fade-up"
          style={{
            animationDelay: `${300 + index * 80}ms`,
            animationFillMode: "forwards",
          }}
        >
          <ActionButton
            icon={button.icon}
            label={button.label}
            description={button.description}
            variant={button.variant}
            disabled={disabled}
            onClick={() => onAction(button.id)}
          />
        </div>
      ))}
    </div>
  );
}
