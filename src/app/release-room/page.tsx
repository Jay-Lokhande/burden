import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReleaseRoomExperience } from "@/components/release-room/ReleaseRoomExperience";

export default function ReleaseRoomPage() {
  return (
    <div className="ambient-glow min-h-screen">
      <Navbar />

      <main className="main-with-nav mx-auto max-w-3xl px-6 pb-16 pt-28 sm:px-8 sm:pt-36">
        <ReleaseRoomExperience />
      </main>

      <Footer />
    </div>
  );
}
