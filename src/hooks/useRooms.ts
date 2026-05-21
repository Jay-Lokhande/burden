"use client";

import { useCallback, useEffect, useState } from "react";
import { createRoom, getRooms } from "@/lib/room-storage";
import { countVentsByRoomId } from "@/lib/storage";
import { migrateLegacyVentsToRooms } from "@/lib/room-utils";
import type { ConversationRoom } from "@/types/room";
import type { PersonType } from "@/types/person";

export interface RoomWithStats extends ConversationRoom {
  ventCount: number;
}

export function useRooms() {
  const [rooms, setRooms] = useState<RoomWithStats[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const refresh = useCallback(() => {
    migrateLegacyVentsToRooms();
    const list = getRooms().map((room) => ({
      ...room,
      ventCount: countVentsByRoomId(room.roomId),
    }));
    setRooms(list);
  }, []);

  useEffect(() => {
    refresh();
    setIsLoaded(true);
  }, [refresh]);

  const createNewRoom = useCallback(
    (personType: PersonType, personName: string) => {
      const room = createRoom({ personType, personName: personName.trim() });
      refresh();
      return room;
    },
    [refresh],
  );

  return {
    rooms,
    isLoaded,
    refresh,
    createNewRoom,
  };
}
