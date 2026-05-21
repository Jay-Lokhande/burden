"use client";

import { useCallback, useState } from "react";
import { getPersonOption } from "@/lib/person";
import type { PersonSelection, PersonType } from "@/types/person";

export type UnsaidFlowStep = "select" | "name" | "vent";

export function useUnsaidFlow() {
  const [step, setStep] = useState<UnsaidFlowStep>("select");
  const [personType, setPersonType] = useState<PersonType | null>(null);
  const [personName, setPersonName] = useState("");

  const selectPerson = useCallback((type: PersonType) => {
    const option = getPersonOption(type);
    setPersonType(type);
    setPersonName(option.defaultName);
    setStep(type === "custom" ? "name" : "name");
  }, []);

  const confirmName = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed || !personType) return false;
    setPersonName(trimmed);
    setStep("vent");
    return true;
  }, [personType]);

  const changePerson = useCallback(() => {
    setPersonType(null);
    setPersonName("");
    setStep("select");
  }, []);

  const editName = useCallback(() => {
    setStep("name");
  }, []);

  const person: PersonSelection | null =
    personType && personName.trim()
      ? { personType, personName: personName.trim() }
      : null;

  return {
    step,
    personType,
    personName,
    person,
    selectPerson,
    setPersonName,
    confirmName,
    changePerson,
    editName,
  };
}
