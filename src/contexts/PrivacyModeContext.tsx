"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  applyPrivacyModeToDocument,
  isPrivacyModeEnabled,
  quickExitToSafePage,
  setPrivacyModeEnabled,
} from "@/lib/privacy-mode";

interface PrivacyModeContextValue {
  isPrivateMode: boolean;
  isReady: boolean;
  togglePrivateMode: () => void;
  enablePrivateMode: () => void;
  quickExit: () => void;
}

const PrivacyModeContext = createContext<PrivacyModeContextValue | null>(null);

export function PrivacyModeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isPrivateMode, setIsPrivateMode] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const syncMode = useCallback((enabled: boolean) => {
    setIsPrivateMode(enabled);
    setPrivacyModeEnabled(enabled);
    applyPrivacyModeToDocument(enabled);
  }, []);

  useEffect(() => {
    syncMode(isPrivacyModeEnabled());
    setIsReady(true);
  }, [syncMode]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      setIsPrivateMode((prev) => {
        const next = !prev;
        setPrivacyModeEnabled(next);
        applyPrivacyModeToDocument(next);
        return next;
      });
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, []);

  const togglePrivateMode = useCallback(() => {
    setIsPrivateMode((prev) => {
      const next = !prev;
      setPrivacyModeEnabled(next);
      applyPrivacyModeToDocument(next);
      return next;
    });
  }, []);

  const enablePrivateMode = useCallback(() => {
    syncMode(true);
  }, [syncMode]);

  const quickExit = useCallback(() => {
    quickExitToSafePage();
  }, []);

  const value = useMemo(
    () => ({
      isPrivateMode,
      isReady,
      togglePrivateMode,
      enablePrivateMode,
      quickExit,
    }),
    [isPrivateMode, isReady, togglePrivateMode, enablePrivateMode, quickExit],
  );

  return (
    <PrivacyModeContext.Provider value={value}>
      {children}
    </PrivacyModeContext.Provider>
  );
}

export function usePrivacyMode(): PrivacyModeContextValue {
  const context = useContext(PrivacyModeContext);
  if (!context) {
    throw new Error("usePrivacyMode must be used within PrivacyModeProvider");
  }
  return context;
}
