import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MySpaceContent } from "@/components/my-space/MySpaceContent";

export default function MySpacePage() {
  return (
    <div className="ambient-glow min-h-screen">
      <Navbar />

      <main className="main-with-nav mx-auto max-w-2xl px-6 pb-12 pt-28 sm:px-8 sm:pt-36">
        <header className="mb-10 sm:mb-12">
          <h1 className="font-[family-name:var(--font-cormorant)] text-3xl font-medium text-[var(--text-primary)] sm:text-4xl">
            My Space
          </h1>
          <p className="mt-3 text-[var(--text-secondary)]">
            Your private archive. Only on this device.
          </p>
        </header>

        <MySpaceContent />
      </main>

      <Footer />
    </div>
  );
}
