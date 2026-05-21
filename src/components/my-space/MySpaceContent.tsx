"use client";

import { Toast } from "@/components/ui/Toast";
import { useMySpace } from "@/hooks/useMySpace";
import { CheckInTrend } from "./CheckInTrend";
import { InsightsPanel } from "./InsightsPanel";
import { EmptyState } from "./EmptyState";
import { EditVentModal } from "./EditVentModal";
import { RoomGroupedVents } from "./RoomGroupedVents";
import { VentFilters } from "./VentFilters";
import { VentSearch } from "./VentSearch";

export function MySpaceContent() {
  const {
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
  } = useMySpace();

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

  return (
    <>
      <div className="space-y-6 sm:space-y-8">
        <CheckInTrend />
        <InsightsPanel />

        {!hasAnyVents ? (
          <EmptyState />
        ) : (
          <div className="space-y-6">
            <VentSearch value={searchQuery} onChange={setSearchQuery} />
            <VentFilters active={filter} onChange={setFilter} />

            {hasFilteredResults ? (
              <RoomGroupedVents
                groups={groupedVents}
                onEdit={setEditingVent}
                onDelete={handleDelete}
                onToggleResolved={handleToggleResolved}
              />
            ) : (
              <p className="py-12 text-center text-sm text-[var(--text-muted)]">
                No thoughts match your search.
              </p>
            )}
          </div>
        )}
      </div>

      <EditVentModal
        vent={editingVent}
        onClose={() => setEditingVent(null)}
        onSave={handleSaveEdit}
      />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
