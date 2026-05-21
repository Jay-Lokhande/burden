"use client";

import { useCallback, useEffect, useState } from "react";
import { loadLastSession, saveLastSession } from "@/lib/release-room";
import type { ReleaseRoomSession } from "@/types/release-room";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ReleaseCalm } from "./ReleaseCalm";
import { ReleaseSetup } from "./ReleaseSetup";
import { ReleaseSpace } from "./ReleaseSpace";

type Phase = "setup" | "release" | "calm";

export function ReleaseRoomExperience() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [session, setSession] = useState<ReleaseRoomSession | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const last = loadLastSession();
    if (last) {
      setSession(last);
    }
    setHydrated(true);
  }, []);

  const handleBegin = useCallback((next: ReleaseRoomSession) => {
    saveLastSession(next.silhouette, next.name, next.mood);
    setSession(next);
    setPhase("release");
  }, []);

  const handleComplete = useCallback(() => {
    setPhase("calm");
  }, []);

  const handleStartAgain = useCallback(() => {
    setPhase("setup");
  }, []);

  if (!hydrated) {
    return (
      <div className="flex justify-center py-24">
        <div
          className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--border-subtle)] border-t-[var(--accent-warm)]"
          aria-label="Loading"
        />
      </div>
    );
  }

  if (phase === "calm" && session) {
    return (
      <ReleaseCalm
        name={session.name}
        reducedMotion={reducedMotion}
        onStartAgain={handleStartAgain}
      />
    );
  }

  if (phase === "release" && session) {
    return (
      <ReleaseSpace
        session={session}
        reducedMotion={reducedMotion}
        onComplete={handleComplete}
      />
    );
  }

  return (
    <ReleaseSetup
      initialSilhouette={session?.silhouette ?? "neutral"}
      initialName={session?.name ?? ""}
      initialMood={session?.mood ?? "frustrated"}
      onBegin={handleBegin}
    />
  );
}
