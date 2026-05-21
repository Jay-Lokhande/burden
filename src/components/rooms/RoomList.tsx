"use client";

import type { RoomWithStats } from "@/hooks/useRooms";
import { RoomCard } from "./RoomCard";

interface RoomListProps {
  rooms: RoomWithStats[];
  onSelectRoom: (roomId: string) => void;
  onCreateNew: () => void;
}

export function RoomList({ rooms, onSelectRoom, onCreateNew }: RoomListProps) {
  return (
    <section aria-labelledby="room-list-heading" className="w-full max-w-2xl">
      <h2
        id="room-list-heading"
        className="text-center font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)] sm:text-3xl"
      >
        Your conversation rooms
      </h2>
      <p className="mt-2 text-center text-sm text-[var(--text-secondary)]">
        Private spaces for what&apos;s left unsaid.
      </p>

      <div className="mt-8 grid gap-3 sm:gap-4">
        {rooms.map((room, index) => (
          <RoomCard
            key={room.roomId}
            room={room}
            index={index}
            onClick={() => onSelectRoom(room.roomId)}
          />
        ))}

        <button
          type="button"
          onClick={onCreateNew}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-transparent px-5 py-6 text-sm text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--border-focus)] hover:text-[var(--text-primary)]"
        >
          <span className="text-lg leading-none text-[var(--accent-warm)]">+</span>
          Create new room
        </button>
      </div>
    </section>
  );
}
