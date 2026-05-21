import { getPersonRecipientLine, getVentHeading } from "@/lib/person";
import type { PersonSelection } from "@/types/person";

interface VentHeadingProps {
  person: PersonSelection;
  onChangePerson?: () => void;
}

export function VentHeading({ person, onChangePerson }: VentHeadingProps) {
  return (
    <header className="text-center">
      <p className="text-xs tracking-wide text-[var(--accent-warm)]/80">
        {getPersonRecipientLine(person)}
      </p>
      <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-2xl font-medium leading-snug text-[var(--text-primary)] sm:text-3xl">
        {getVentHeading(person)}
      </h2>
      {onChangePerson && (
        <button
          type="button"
          onClick={onChangePerson}
          className="mt-4 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-secondary)]"
        >
          Change who this is for
        </button>
      )}
    </header>
  );
}
