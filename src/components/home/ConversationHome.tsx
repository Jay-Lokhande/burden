"use client";

import { useCallback, useState } from "react";
import { getRoomById } from "@/lib/room-storage";
import { useRooms } from "@/hooks/useRooms";
import { CreateRoomFlow } from "@/components/rooms/CreateRoomFlow";
import { RoomExperience } from "@/components/rooms/RoomExperience";
import { RoomList } from "@/components/rooms/RoomList";
import type { ConversationRoom } from "@/types/room";

type HomeView = "list" | "create" | "room";

export function ConversationHome() {
  const { rooms, isLoaded, refresh, createNewRoom } = useRooms();
  const [view, setView] = useState<HomeView>("list");
  const [activeRoom, setActiveRoom] = useState<ConversationRoom | null>(null);

  const enterRoom = useCallback((roomId: string) => {
    const room = getRoomById(roomId);
    if (!room) return;
    setActiveRoom(room);
    setView("room");
  }, []);

  const handleRoomCreated = useCallback((room: ConversationRoom) => {
    setActiveRoom(room);
    setView("room");
  }, []);

  const handleBackToList = useCallback(() => {
    setActiveRoom(null);
    setView("list");
    refresh();
  }, [refresh]);

  if (!isLoaded) {
    return (
      <div className="flex justify-center py-24">
        <div
          className="h-6 w-6 rounded-full border-2 border-[var(--border-subtle)] border-t-[var(--accent-warm)] animate-spin"
          aria-label="Loading"
        />
      </div>
    );
  }

  if (view === "create") {
    return (
      <CreateRoomFlow
        createRoom={createNewRoom}
        onComplete={handleRoomCreated}
        onCancel={handleBackToList}
      />
    );
  }

  if (view === "room" && activeRoom) {
    return (
      <RoomExperience
        room={activeRoom}
        onBack={handleBackToList}
        onRoomUpdated={refresh}
      />
    );
  }

  return (
    <RoomList
      rooms={rooms}
      onSelectRoom={enterRoom}
      onCreateNew={() => setView("create")}
    />
  );
}
