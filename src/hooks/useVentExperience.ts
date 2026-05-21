"use client";

import { useCallback, useRef, useState } from "react";
import { BURN_TIMING, getRandomBurnMessage } from "@/lib/burn";
import { playBurnSound } from "@/lib/burn-sound";
import { TOAST_MESSAGES } from "@/lib/constants";
import { roomToPersonSelection } from "@/lib/room-utils";
import { saveForLaterVent, savePrivateVent } from "@/lib/vent-actions";
import { isValidVentText } from "@/lib/vent-validation";
import type { ConversationRoom } from "@/types/room";
import type { VentActionId, VentInputMethod, VentMetadata } from "@/types/vent";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useToast } from "./useToast";

export type BurnPhase = "idle" | "burning" | "complete";

interface UseVentExperienceOptions {
  room: ConversationRoom;
  onVentSaved?: () => void;
}

export function useVentExperience({ room, onVentSaved }: UseVentExperienceOptions) {
  const [content, setContent] = useState("");
  const [burnPhase, setBurnPhase] = useState<BurnPhase>("idle");
  const [burnSnapshot, setBurnSnapshot] = useState("");
  const [burnCalmingMessage, setBurnCalmingMessage] = useState("");
  const inputMethodRef = useRef<VentInputMethod>("text");
  const prefersReducedMotion = usePrefersReducedMotion();
  const toast = useToast();

  const person = roomToPersonSelection(room);

  const isBurning = burnPhase === "burning";
  const isBurnComplete = burnPhase === "complete";
  const isBusy = isBurning || isBurnComplete;
  const hasContent = isValidVentText(content);

  const markVoiceInput = useCallback(() => {
    inputMethodRef.current = "voice";
  }, []);

  const handleContentChange = useCallback((value: string) => {
    setContent(value);
  }, []);

  const clearContent = useCallback(() => {
    setContent("");
    inputMethodRef.current = "text";
  }, []);

  const dismissBurnMessage = useCallback(() => {
    setBurnPhase("idle");
    setBurnSnapshot("");
    setBurnCalmingMessage("");
  }, []);

  const getMetadata = useCallback((): VentMetadata => {
    return {
      roomId: room.roomId,
      personType: room.personType,
      personName: room.personName,
      inputMethod: inputMethodRef.current,
    };
  }, [room]);

  const burn = useCallback(() => {
    const snapshot = content.trim();
    if (!snapshot) return;

    setBurnSnapshot(snapshot);
    setBurnCalmingMessage(getRandomBurnMessage());
    setBurnPhase("burning");
    playBurnSound();

    const animationMs = prefersReducedMotion
      ? BURN_TIMING.reducedAnimationMs
      : BURN_TIMING.animationMs;
    const messageMs = prefersReducedMotion
      ? BURN_TIMING.reducedMessageMs
      : BURN_TIMING.messageMs;

    window.setTimeout(() => {
      clearContent();
      setBurnPhase("complete");

      window.setTimeout(() => {
        dismissBurnMessage();
      }, messageMs);
    }, animationMs);
  }, [content, prefersReducedMotion, clearContent, dismissBurnMessage]);

  const handleAction = useCallback(
    (id: VentActionId) => {
      if (!isValidVentText(content) || isBusy) return;

      if (id === "burn") {
        burn();
        return;
      }

      const metadata = getMetadata();
      const result =
        id === "private"
          ? savePrivateVent(content, metadata)
          : saveForLaterVent(content, metadata);

      if (!result.success) return;

      toast.show(
        id === "private"
          ? TOAST_MESSAGES.savedPrivate
          : TOAST_MESSAGES.savedForLater,
      );
      clearContent();
      onVentSaved?.();
    },
    [content, isBusy, burn, clearContent, toast, getMetadata, onVentSaved],
  );

  return {
    content,
    setContent: handleContentChange,
    clearContent,
    hasContent,
    person,
    burnPhase,
    burnSnapshot,
    burnCalmingMessage,
    isBurning,
    isBurnComplete,
    isBusy,
    prefersReducedMotion,
    handleAction,
    dismissBurnMessage,
    markVoiceInput,
    toast,
  };
}
