import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { DailyCheckIn } from "@/components/home/DailyCheckIn";
import { ConversationHome } from "@/components/home/ConversationHome";
import { HowItWorks } from "@/components/home/HowItWorks";

export default function Home() {
  return (
    <div className="ambient-glow min-h-screen">
      <Navbar />

      <main className="main-with-nav mx-auto max-w-5xl px-6 pb-8 pt-28 sm:px-8 sm:pt-36">
        <div className="flex flex-col items-center gap-12 sm:gap-16">
          <Hero />
          <DailyCheckIn />
          <div
            className="w-full opacity-0-start animate-fade-up animation-delay-200"
            style={{ animationFillMode: "forwards" }}
          >
            <ConversationHome />
          </div>
        </div>

        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
}
