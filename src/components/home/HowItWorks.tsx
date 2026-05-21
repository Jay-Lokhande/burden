import { HOW_IT_WORKS_STEPS } from "@/lib/constants";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-t border-[var(--border-subtle)] py-20 sm:py-28"
      aria-labelledby="how-it-works-heading"
    >
      <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
        <h2
          id="how-it-works-heading"
          className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)] sm:text-3xl"
        >
          How it works
        </h2>

        <div className="mt-14 flex flex-col items-center gap-10 sm:mt-16 sm:flex-row sm:justify-center sm:gap-6">
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <div key={item.step} className="flex items-center gap-6">
              <div className="flex flex-col items-center">
                <span className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-[var(--text-primary)] sm:text-3xl">
                  {item.label}
                </span>
                <span className="mt-2 text-sm text-[var(--text-muted)]">
                  {item.description}
                </span>
              </div>
              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <span
                  className="hidden text-[var(--text-muted)] sm:inline"
                  aria-hidden
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>

        <p className="mt-12 text-sm tracking-[0.15em] text-[var(--text-muted)]">
          Choose → Speak → Release
        </p>
      </div>
    </section>
  );
}
