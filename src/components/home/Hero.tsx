export function Hero() {
  return (
    <section className="text-center">
      <p
        className="opacity-0-start animate-fade-up text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase"
        style={{ animationFillMode: "forwards" }}
      >
        Conversation rooms
      </p>
      <h1
        className="opacity-0-start animate-fade-up animation-delay-100 mt-4 font-[family-name:var(--font-cormorant)] text-4xl font-medium leading-[1.15] tracking-tight text-[var(--text-primary)] sm:text-5xl md:text-6xl"
        style={{ animationFillMode: "forwards" }}
      >
        What&apos;s left unsaid?
      </h1>
      <p
        className="opacity-0-start animate-fade-up animation-delay-200 mt-4 text-base text-[var(--text-secondary)] sm:mt-5 sm:text-lg"
        style={{ animationFillMode: "forwards" }}
      >
        Private rooms for the words you never sent.
      </p>
    </section>
  );
}
