"use client";

import { useCallback, useMemo, useState } from "react";
import { getRandomBurnMessage } from "@/lib/burn";
import { formatLetter } from "@/lib/letter-format";
import { copyLetterText, exportLetterAsPdf } from "@/lib/letter-export";
import { deleteLetter, saveLetter } from "@/lib/letter-storage";
import { savePrivateVent } from "@/lib/vent-actions";
import { isValidVentText } from "@/lib/vent-validation";
import type { ConversationRoom } from "@/types/room";
import type { VentMetadata } from "@/types/vent";
import { formatRoomRecipient } from "@/lib/room-utils";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { useToast } from "./useToast";

export type LetterBurnPhase = "idle" | "burning" | "complete";

export interface LetterDraft {
  text: string;
  sourceVentId?: string;
}

interface UseUnsentLetterOptions {
  room: ConversationRoom;
  metadata: VentMetadata;
  onLetterSaved?: () => void;
}

export function useUnsentLetter({
  room,
  metadata,
  onLetterSaved,
}: UseUnsentLetterOptions) {
  const [savedLetterId, setSavedLetterId] = useState<string | null>(null);
  const [burnPhase, setBurnPhase] = useState<LetterBurnPhase>("idle");
  const [burnMessage, setBurnMessage] = useState("");
  const prefersReducedMotion = usePrefersReducedMotion();
  const toast = useToast();

  const recipient = formatRoomRecipient(room);

  const formatDraft = useCallback(
    (text: string) => formatLetter(recipient, text),
    [recipient],
  );

  const handleSavePrivately = useCallback(
    (text: string, sourceVentId?: string) => {
      if (!isValidVentText(text)) return false;

      const letter = formatDraft(text);

      const saved = saveLetter({
        roomId: room.roomId,
        recipient: letter.recipient,
        body: letter.body,
        personType: room.personType,
        personName: room.personName,
        sourceVentId,
      });

      setSavedLetterId(saved.id);

      if (!sourceVentId) {
        savePrivateVent(letter.body, metadata);
      }

      onLetterSaved?.();
      toast.show("Letter saved privately");
      return true;
    },
    [formatDraft, metadata, onLetterSaved, room, toast],
  );

  const handleCopy = useCallback(
    async (text: string) => {
      const letter = formatDraft(text);
      const ok = await copyLetterText(letter.plainText);
      toast.show(ok ? "Letter copied" : "Could not copy — try again");
      return ok;
    },
    [formatDraft, toast],
  );

  const handleExportPdf = useCallback(
    (text: string) => {
      const letter = formatDraft(text);
      const ok = exportLetterAsPdf(letter);
      toast.show(
        ok
          ? "Print dialog opened — choose Save as PDF"
          : "Could not open print — allow pop-ups",
      );
      return ok;
    },
    [formatDraft, toast],
  );

  const handleBurnLetter = useCallback(
    (text: string, onComplete: () => void) => {
      if (burnPhase !== "idle") return;

      setBurnMessage(getRandomBurnMessage());
      setBurnPhase("burning");

      const duration = prefersReducedMotion ? 380 : 2200;

      window.setTimeout(() => {
        setBurnPhase("complete");
      }, duration);

      window.setTimeout(() => {
        if (savedLetterId) {
          deleteLetter(savedLetterId);
          setSavedLetterId(null);
        }
        setBurnPhase("idle");
        setBurnMessage("");
        onComplete();
      }, duration + (prefersReducedMotion ? 1200 : 2400));
    },
    [burnPhase, prefersReducedMotion, savedLetterId],
  );

  const resetSavedLetter = useCallback(() => {
    setSavedLetterId(null);
    setBurnPhase("idle");
    setBurnMessage("");
  }, []);

  return useMemo(
    () => ({
      recipient,
      savedLetterId,
      burnPhase,
      burnMessage,
      prefersReducedMotion,
      formatDraft,
      handleSavePrivately,
      handleCopy,
      handleExportPdf,
      handleBurnLetter,
      resetSavedLetter,
      toast,
    }),
    [
      recipient,
      savedLetterId,
      burnPhase,
      burnMessage,
      prefersReducedMotion,
      formatDraft,
      handleSavePrivately,
      handleCopy,
      handleExportPdf,
      handleBurnLetter,
      resetSavedLetter,
      toast,
    ],
  );
}
