"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getMoodConfig,
  METER_FINISH_THRESHOLD,
  SESSION_MAX_MS,
} from "@/lib/release-room";
import type { EmotionalMood } from "@/types/release-room";

interface UseReleaseSessionOptions {
  mood: EmotionalMood;
  onSessionEnd: () => void;
}

export function useReleaseSession({ mood, onSessionEnd }: UseReleaseSessionOptions) {
  const config = getMoodConfig(mood);
  const [meter, setMeter] = useState(100);
  const [secondsLeft, setSecondsLeft] = useState(
    Math.ceil(SESSION_MAX_MS / 1000),
  );
  const endedRef = useRef(false);

  const endSession = useCallback(() => {
    if (endedRef.current) return;
    endedRef.current = true;
    onSessionEnd();
  }, [onSessionEnd]);

  useEffect(() => {
    endedRef.current = false;
    const started = Date.now();
    const tick = window.setInterval(() => {
      const elapsed = Date.now() - started;
      const remaining = Math.max(0, SESSION_MAX_MS - elapsed);
      setSecondsLeft(Math.ceil(remaining / 1000));
      if (remaining <= 0) endSession();
    }, 250);
    return () => clearInterval(tick);
  }, [endSession]);

  const registerRelease = useCallback(() => {
    setMeter((prev) => {
      const next = Math.max(0, prev - config.meterDrain);
      if (next <= METER_FINISH_THRESHOLD && !endedRef.current) {
        window.setTimeout(endSession, 600);
      }
      return next;
    });
  }, [config.meterDrain, endSession]);

  const canRestEarly = meter <= 35;

  return {
    meter,
    secondsLeft,
    registerRelease,
    endSession,
    canRestEarly,
    config,
  };
}
