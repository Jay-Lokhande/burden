"use client";

import { PersonNameStep } from "@/components/unsaid/PersonNameStep";
import { PersonSelector } from "@/components/unsaid/PersonSelector";
import { getPersonOption } from "@/lib/person";
import type { ConversationRoom } from "@/types/room";
import type { PersonType } from "@/types/person";
import { useCallback, useState } from "react";

interface CreateRoomFlowProps {
  onComplete: (room: ConversationRoom) => void;
  onCancel: () => void;
  createRoom: (personType: PersonType, personName: string) => ConversationRoom;
}

export function CreateRoomFlow({
  onComplete,
  onCancel,
  createRoom,
}: CreateRoomFlowProps) {
  const [step, setStep] = useState<"select" | "name">("select");
  const [personType, setPersonType] = useState<PersonType | null>(null);
  const [personName, setPersonName] = useState("");

  const selectPerson = useCallback((type: PersonType) => {
    const option = getPersonOption(type);
    setPersonType(type);
    setPersonName(option.defaultName);
    setStep("name");
  }, []);

  const handleBack = useCallback(() => {
    if (step === "name") {
      setStep("select");
      setPersonType(null);
      return;
    }
    onCancel();
  }, [step, onCancel]);

  const handleContinue = useCallback(
    (name: string) => {
      if (!personType || !name.trim()) return;
      const room = createRoom(personType, name.trim());
      onComplete(room);
    },
    [personType, createRoom, onComplete],
  );

  if (step === "select") {
    return (
      <div>
        <button
          type="button"
          onClick={onCancel}
          className="mb-6 text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
        >
          ← Back to rooms
        </button>
        <PersonSelector
          onSelect={selectPerson}
          title="Who is this room for?"
          subtitle="You'll return here anytime you need to say more."
        />
      </div>
    );
  }

  if (step === "name" && personType) {
    return (
      <div>
        <PersonNameStep
          personType={personType}
          initialName={personName}
          onBack={handleBack}
          onContinue={handleContinue}
        />
      </div>
    );
  }

  return null;
}
