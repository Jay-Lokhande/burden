"use client";

import {
  formatRoomLastActive,
  formatRoomRecipient,
} from "@/lib/room-utils";
import { getPersonTypeLabel } from "@/lib/person";
import type { RoomWithStats } from "@/hooks/useRooms";

interface RoomCardProps {
  room: RoomWithStats;
  onClick: () => void;
  index?: number;
}

export function RoomCard({ room, onClick, index = 0 }: RoomCardProps) {
  const recipient = formatRoomRecipient(room);
  const category =
    room.personType === "myself"
      ? null
      : getPersonTypeLabel(room.personType);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group opacity-0-start animate-fade-up flex w-full flex-col items-start rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-5 text-left transition-all duration-300 hover:border-[var(--border-focus)] hover:bg-[var(--bg-elevated)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.22)] active:scale-[0.99] sm:px-6 sm:py-6"
      style={{
        animationDelay: `${index * 50}ms`,
        animationFillMode: "forwards",
      }}
    >
      <span className="text-xs tracking-wide text-[var(--text-muted)]">
        To
      </span>
      <span className="privacy-sensitive mt-1 font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-warm)]">
        {recipient}
      </span>
      {category && category !== recipient && (
        <span className="privacy-sensitive mt-1 text-xs text-[var(--text-muted)]">
          {category}
        </span>
      )}
      <span className="mt-4 text-xs text-[var(--text-secondary)]">
        {room.ventCount === 0
          ? "A quiet room — write when ready"
          : `${room.ventCount} thought${room.ventCount === 1 ? "" : "s"}`}
        <span className="text-[var(--text-muted)]">
          {" "}
          · {formatRoomLastActive(room.lastUpdated)}
        </span>
      </span>
    </button>
  );
}
