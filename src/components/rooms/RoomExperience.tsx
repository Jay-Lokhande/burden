"use client";

import { useCallback, useMemo, useState } from "react";
import { Toast } from "@/components/ui/Toast";
import { UnsentLetterModal } from "@/components/letters/UnsentLetterModal";
import { TurnIntoLetterButton } from "@/components/letters/TurnIntoLetterButton";
import { getRoomPrompt } from "@/lib/person";
import { formatRoomRecipient } from "@/lib/room-utils";
import { getVentsByRoomId } from "@/lib/storage";
import { getPersonTypeLabel } from "@/lib/person";
import { useVentExperience } from "@/hooks/useVentExperience";
import { useUnsentLetter, type LetterDraft } from "@/hooks/useUnsentLetter";
import type { ConversationRoom } from "@/types/room";
import type { StoredVent } from "@/types/vent";
import { BurnVentBox } from "@/components/home/BurnVentBox";
import { SupportiveText } from "@/components/home/SupportiveText";
import { ActionButtons } from "@/components/home/ActionButtons";
import { JournalEntry } from "./JournalEntry";

interface RoomExperienceProps {
  room: ConversationRoom;
  onBack: () => void;
  onRoomUpdated?: () => void;
}

export function RoomExperience({
  room,
  onBack,
  onRoomUpdated,
}: RoomExperienceProps) {
  const [entries, setEntries] = useState(() => getVentsByRoomId(room.roomId));
  const [letterDraft, setLetterDraft] = useState<LetterDraft | null>(null);
  const [letterOpen, setLetterOpen] = useState(false);

  const refreshEntries = useCallback(() => {
    setEntries(getVentsByRoomId(room.roomId));
    onRoomUpdated?.();
  }, [room.roomId, onRoomUpdated]);

  const vent = useVentExperience({
    room,
    onVentSaved: refreshEntries,
  });

  const letterMeta = useMemo(
    () => ({
      roomId: room.roomId,
      personType: room.personType,
      personName: room.personName,
      inputMethod: "text" as const,
    }),
    [room],
  );

  const letter = useUnsentLetter({
    room,
    metadata: letterMeta,
    onLetterSaved: refreshEntries,
  });

  const person = vent.person;
  const prompt = getRoomPrompt(person);
  const recipient = formatRoomRecipient(room);
  const category =
    room.personType === "myself" ? null : getPersonTypeLabel(room.personType);

  const handleContentChange = (value: string) => {
    if (vent.isBurnComplete) vent.dismissBurnMessage();
    vent.setContent(value);
  };

  const openLetter = useCallback((draft: LetterDraft) => {
    letter.resetSavedLetter();
    setLetterDraft(draft);
    setLetterOpen(true);
  }, [letter]);

  const closeLetter = useCallback(() => {
    if (letter.burnPhase !== "idle") return;
    setLetterOpen(false);
    setLetterDraft(null);
    letter.resetSavedLetter();
  }, [letter]);

  const handleTurnComposerIntoLetter = () => {
    if (!vent.hasContent) return;
    openLetter({ text: vent.content });
  };

  const handleTurnVentIntoLetter = (entry: StoredVent) => {
    openLetter({ text: entry.text, sourceVentId: entry.id });
  };

  const formattedLetter = letterDraft
    ? letter.formatDraft(letterDraft.text)
    : null;

  return (
    <>
      <div className="mx-auto w-full max-w-2xl">
        <header className="border-b border-[var(--border-subtle)] pb-8">
          <button
            type="button"
            onClick={onBack}
            className="text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-secondary)]"
          >
            ← All rooms
          </button>
          <p className="mt-6 text-xs tracking-wide text-[var(--accent-warm)]/80">
            Conversation room
          </p>
          <h1 className="privacy-sensitive mt-2 font-[family-name:var(--font-cormorant)] text-3xl font-medium text-[var(--text-primary)] sm:text-4xl">
            To: {recipient}
          </h1>
          {category && category !== recipient && (
            <p className="privacy-sensitive mt-1 text-sm text-[var(--text-muted)]">
              {category}
            </p>
          )}
          <p className="mt-4 text-sm text-[var(--text-secondary)]">
            Only your words live here. No replies. No audience.
          </p>
        </header>

        {entries.length > 0 && (
          <section
            className="mt-10 space-y-10"
            aria-label="Previous thoughts"
          >
            <h2 className="text-xs tracking-[0.15em] text-[var(--text-muted)] uppercase">
              Your journal
            </h2>
            <div className="space-y-10">
              {entries.map((entry) => (
                <JournalEntry
                  key={entry.id}
                  vent={entry}
                  onTurnIntoLetter={handleTurnVentIntoLetter}
                />
              ))}
            </div>
          </section>
        )}

        {entries.length === 0 && (
          <p className="mt-10 text-center text-sm text-[var(--text-muted)]">
            This room is empty. Say what you need to — only you will see it.
          </p>
        )}

        <section className="mt-12 space-y-6 border-t border-[var(--border-subtle)] pt-10 sm:space-y-8">
          <h2 className="text-center font-[family-name:var(--font-cormorant)] text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
            {prompt}
          </h2>
          <BurnVentBox
            value={vent.content}
            onChange={handleContentChange}
            charCount={vent.content.length}
            burnPhase={vent.burnPhase}
            burnSnapshot={vent.burnSnapshot}
            burnCalmingMessage={vent.burnCalmingMessage}
            prefersReducedMotion={vent.prefersReducedMotion}
            onVoiceUsed={vent.markVoiceInput}
          />
          <SupportiveText visible={vent.hasContent && !vent.isBusy} />
          <div className="flex flex-col items-center gap-4">
            <TurnIntoLetterButton
              onClick={handleTurnComposerIntoLetter}
              disabled={!vent.hasContent || vent.isBusy}
            />
            <ActionButtons
              disabled={!vent.hasContent || vent.isBusy}
              onAction={vent.handleAction}
            />
          </div>
        </section>
      </div>

      <UnsentLetterModal
        open={letterOpen}
        letter={formattedLetter}
        burnPhase={letter.burnPhase}
        burnMessage={letter.burnMessage}
        prefersReducedMotion={letter.prefersReducedMotion}
        onClose={closeLetter}
        onSave={() => {
          if (!letterDraft) return;
          letter.handleSavePrivately(
            letterDraft.text,
            letterDraft.sourceVentId,
          );
        }}
        onBurn={() => {
          if (!letterDraft) return;
          letter.handleBurnLetter(letterDraft.text, () => {
            setLetterOpen(false);
            setLetterDraft(null);
            if (!letterDraft.sourceVentId) {
              vent.clearContent();
            }
          });
        }}
        onExportPdf={() => {
          if (!letterDraft) return;
          letter.handleExportPdf(letterDraft.text);
        }}
        onCopy={() => {
          if (!letterDraft) return;
          letter.handleCopy(letterDraft.text);
        }}
      />

      <Toast message={vent.toast.message} visible={vent.toast.visible} />
      <Toast message={letter.toast.message} visible={letter.toast.visible} />
    </>
  );
}
