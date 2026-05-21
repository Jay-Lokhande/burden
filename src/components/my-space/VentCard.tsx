"use client";

import { useState } from "react";
import {
  formatVentDate,
  getActionLabel,
  getVentPreview,
} from "@/lib/vent-archive";
import {
  getStoredPersonCategory,
  getStoredPersonDisplay,
} from "@/lib/person";
import type { StoredVent } from "@/types/vent";

interface VentCardProps {
  vent: StoredVent;
  onEdit: (vent: StoredVent) => void;
  onDelete: (id: string) => void;
  onToggleResolved: (id: string) => void;
  hideRecipient?: boolean;
}

export function VentCard({
  vent,
  onEdit,
  onDelete,
  onToggleResolved,
  hideRecipient = false,
}: VentCardProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const recipient = getStoredPersonDisplay(vent);
  const category = getStoredPersonCategory(vent);

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    onDelete(vent.id);
    setConfirmDelete(false);
  };

  return (
    <article
      className={`group relative rounded-2xl border bg-[var(--bg-surface)] p-5 transition-all duration-300 sm:p-6 ${
        vent.resolved
          ? "border-[var(--border-subtle)] opacity-70"
          : "border-[var(--border-subtle)] hover:border-[var(--border-focus)] hover:shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <time
          dateTime={vent.createdAt}
          className="text-xs tracking-wide text-[var(--text-muted)] uppercase"
        >
          {formatVentDate(vent.createdAt)}
        </time>
        <div className="flex flex-wrap items-center gap-2">
          {vent.resolved && (
            <span className="rounded-full border border-[rgba(130,155,130,0.25)] bg-[rgba(90,115,90,0.08)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]">
              Resolved
            </span>
          )}
          <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-xs text-[var(--text-muted)]">
            {getActionLabel(vent.actionType)}
          </span>
        </div>
      </div>

      {recipient && !hideRecipient && (
        <div className="privacy-sensitive mt-4">
          <p className="text-sm font-medium text-[var(--accent-warm)]">
            To: {recipient}
          </p>
          {category && category !== recipient && (
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              {category}
            </p>
          )}
        </div>
      )}

      {vent.mood && (
        <p className="privacy-sensitive mt-3 text-xs text-[var(--text-muted)]">
          {vent.mood}
        </p>
      )}

      <p
        className={`privacy-sensitive mt-3 text-[15px] leading-relaxed text-[var(--text-primary)] sm:text-base ${
          vent.resolved ? "line-clamp-2 text-[var(--text-secondary)]" : ""
        }`}
      >
        &ldquo;{getVentPreview(vent.text)}&rdquo;
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-4">
        <button
          type="button"
          onClick={() => onEdit(vent)}
          className="text-sm text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onToggleResolved(vent.id)}
          className="text-sm text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--text-primary)]"
        >
          {vent.resolved ? "Mark active" : "Mark resolved"}
        </button>
        {confirmDelete ? (
          <span className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleDelete}
              className="text-sm text-[rgba(200,140,100,0.9)] transition-opacity hover:opacity-80"
            >
              Confirm delete
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="text-sm text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
            >
              Cancel
            </button>
          </span>
        ) : (
          <button
            type="button"
            onClick={handleDelete}
            className="text-sm text-[var(--text-muted)] transition-colors duration-200 hover:text-[rgba(200,140,100,0.85)]"
          >
            Delete
          </button>
        )}
      </div>
    </article>
  );
}
