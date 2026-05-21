import Link from "next/link";
import { MY_SPACE_EMPTY_MESSAGE } from "@/lib/constants";

interface EmptyStateProps {
  showWriteLink?: boolean;
}

export function EmptyState({ showWriteLink = true }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 px-8 py-16 text-center">
      <p className="font-[family-name:var(--font-cormorant)] text-xl text-[var(--text-secondary)] sm:text-2xl">
        {MY_SPACE_EMPTY_MESSAGE}
      </p>
      {showWriteLink && (
        <Link
          href="/"
          className="mt-6 text-sm text-[var(--text-muted)] transition-colors duration-300 hover:text-[var(--accent-warm)]"
        >
          Write something →
        </Link>
      )}
    </div>
  );
}
