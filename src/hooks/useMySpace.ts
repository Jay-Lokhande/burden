"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { TOAST_MESSAGES } from "@/lib/constants";
import { groupVentsByRoom, migrateLegacyVentsToRooms } from "@/lib/room-utils";
import { filterAndSearchVents } from "@/lib/vent-archive";
import {
  editVent,
  removeVent,
  toggleVentResolved,
} from "@/lib/vent-actions";
import { getVents } from "@/lib/storage";
import type { RoomVentGroup, StoredVent, VentFilter } from "@/types/vent";
import { useToast } from "./useToast";

export function useMySpace() {
  const [vents, setVents] = useState<StoredVent[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<VentFilter>("all");
  const [editingVent, setEditingVent] = useState<StoredVent | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const toast = useToast();

  const refresh = useCallback(() => {
    migrateLegacyVentsToRooms();
    setVents(getVents());
  }, []);

  useEffect(() => {
    refresh();
    setIsLoaded(true);
  }, [refresh]);

  const filteredVents = useMemo(
    () => filterAndSearchVents(vents, { filter, query: searchQuery }),
    [vents, filter, searchQuery],
  );

  const groupedVents = useMemo(
    () => groupVentsByRoom(filteredVents),
    [filteredVents],
  );

  const hasAnyVents = vents.length > 0;
  const hasFilteredResults = filteredVents.length > 0;

  const handleDelete = useCallback(
    (id: string) => {
      if (!removeVent(id)) return;
      refresh();
      toast.show(TOAST_MESSAGES.deleted);
    },
    [refresh, toast],
  );

  const handleToggleResolved = useCallback(
    (id: string) => {
      const updated = toggleVentResolved(id);
      if (!updated) return;
      refresh();
      toast.show(
        updated.resolved
          ? TOAST_MESSAGES.markedResolved
          : TOAST_MESSAGES.markedUnresolved,
      );
    },
    [refresh, toast],
  );

  const handleSaveEdit = useCallback(
    (id: string, text: string, mood?: string) => {
      const result = editVent(id, text, mood);
      if (!result.success) return false;

      refresh();
      setEditingVent(null);
      toast.show(TOAST_MESSAGES.updated);
      return true;
    },
    [refresh, toast],
  );

  return {
    vents,
    filteredVents,
    groupedVents,
    searchQuery,
    setSearchQuery,
    filter,
    setFilter,
    editingVent,
    setEditingVent,
    isLoaded,
    hasAnyVents,
    hasFilteredResults,
    handleDelete,
    handleToggleResolved,
    handleSaveEdit,
    toast,
  };
}
