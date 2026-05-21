"use client";

import type { RoomVentGroup } from "@/types/vent";
import type { StoredVent } from "@/types/vent";
import { VentCard } from "./VentCard";

interface RoomGroupedVentsProps {
  groups: RoomVentGroup[];
  onEdit: (vent: StoredVent) => void;
  onDelete: (id: string) => void;
  onToggleResolved: (id: string) => void;
}

export function RoomGroupedVents({
  groups,
  onEdit,
  onDelete,
  onToggleResolved,
}: RoomGroupedVentsProps) {
  return (
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.roomId} aria-labelledby={`room-${group.roomId}`}>
          <h2
            id={`room-${group.roomId}`}
            className="privacy-sensitive mb-4 font-[family-name:var(--font-cormorant)] text-xl font-medium text-[var(--text-primary)]"
          >
            To: {group.roomLabel}
          </h2>
          <ul className="grid gap-4 sm:gap-5">
            {group.vents.map((vent) => (
              <li key={vent.id}>
                <VentCard
                  vent={vent}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onToggleResolved={onToggleResolved}
                  hideRecipient
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
