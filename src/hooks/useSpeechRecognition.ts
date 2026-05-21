"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  createSpeechRecognition,
  getLanguageOption,
  getSpeechUnsupportedReason,
  getStoredSpeechLanguage,
  isSpeechRecognitionSupported,
  joinTranscript,
  mapSpeechError,
  parseRecognitionResults,
  setStoredSpeechLanguage,
} from "@/lib/speech-utils";
import type { SpeechLanguageId, SpeechSessionStatus } from "@/types/speech";

interface UseSpeechRecognitionOptions {
  onTranscript: (text: string) => void;
  maxLength?: number;
}

export function useSpeechRecognition({
  onTranscript,
  maxLength = 10000,
}: UseSpeechRecognitionOptions) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [status, setStatus] = useState<SpeechSessionStatus>("idle");
  const [languageId, setLanguageId] = useState<SpeechLanguageId>("en-in");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [livePreview, setLivePreview] = useState("");
  const [isSupported, setIsSupported] = useState(false);

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const listeningIntentRef = useRef(false);
  const restartTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const baseTextRef = useRef("");
  const sessionFinalRef = useRef("");
  const onTranscriptRef = useRef(onTranscript);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    setLanguageId(getStoredSpeechLanguage());
    setIsSupported(isSpeechRecognitionSupported());
  }, []);

  const pushToTextarea = useCallback(
    (interimPart = "") => {
      const spoken = joinTranscript(sessionFinalRef.current, interimPart);
      const combined = joinTranscript(baseTextRef.current, spoken);
      const next = combined.slice(0, maxLength);
      onTranscriptRef.current(next);
      return next;
    },
    [maxLength],
  );

  const clearRestartTimer = useCallback(() => {
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
  }, []);

  const detachRecognition = useCallback((recognition: SpeechRecognition) => {
    recognition.onresult = null;
    recognition.onerror = null;
    recognition.onend = null;
    recognition.onstart = null;
  }, []);

  const stopRecognition = useCallback(() => {
    clearRestartTimer();
    listeningIntentRef.current = false;

    const recognition = recognitionRef.current;
    if (!recognition) return;

    detachRecognition(recognition);
    try {
      recognition.abort();
    } catch {
      try {
        recognition.stop();
      } catch {
        /* already stopped */
      }
    }
    recognitionRef.current = null;
  }, [clearRestartTimer, detachRecognition]);

  const scheduleRestart = useCallback(
    (recognition: SpeechRecognition) => {
      clearRestartTimer();
      restartTimerRef.current = setTimeout(() => {
        if (!listeningIntentRef.current || recognitionRef.current !== recognition) {
          return;
        }
        try {
          recognition.start();
        } catch {
          setStatus("paused");
          listeningIntentRef.current = false;
        }
      }, 250);
    },
    [clearRestartTimer],
  );

  const openModal = useCallback((currentText: string) => {
    const unsupported = getSpeechUnsupportedReason();

    baseTextRef.current = currentText;
    sessionFinalRef.current = "";
    setLivePreview(currentText);
    setErrorMessage(unsupported);
    setStatus(unsupported ? "unsupported" : "idle");
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(
    (restoreBase = false) => {
      stopRecognition();
      setLivePreview("");
      setIsModalOpen(false);
      setStatus("idle");
      setErrorMessage(null);

      if (restoreBase) {
        onTranscriptRef.current(baseTextRef.current.slice(0, maxLength));
      }
    },
    [maxLength, stopRecognition],
  );

  const startListening = useCallback(() => {
    const unsupported = getSpeechUnsupportedReason();
    if (unsupported) {
      setStatus("unsupported");
      setErrorMessage(unsupported);
      return;
    }

    stopRecognition();
    listeningIntentRef.current = true;
    setErrorMessage(null);

    const recognition = createSpeechRecognition();
    if (!recognition) {
      setStatus("unsupported");
      setErrorMessage(getSpeechUnsupportedReason());
      return;
    }

    const lang = getLanguageOption(languageId).bcp47;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = lang;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setStatus("listening");
      setErrorMessage(null);
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const { finalText, interimText } = parseRecognitionResults(event.results);
      sessionFinalRef.current = finalText;

      const preview = pushToTextarea(interimText);
      setLivePreview(preview);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error === "aborted") return;

      if (event.error === "no-speech") {
        setErrorMessage(mapSpeechError(event.error));
        return;
      }

      listeningIntentRef.current = false;
      setStatus("error");
      setErrorMessage(mapSpeechError(event.error));
      stopRecognition();
    };

    recognition.onend = () => {
      if (recognitionRef.current !== recognition) return;

      setLivePreview(pushToTextarea());

      if (listeningIntentRef.current) {
        scheduleRestart(recognition);
      } else {
        setStatus((prev) => (prev === "listening" ? "paused" : prev));
      }
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
      setStatus("listening");
    } catch {
      listeningIntentRef.current = false;
      setStatus("error");
      setErrorMessage(
        "Could not start listening. Wait a moment and tap Start speaking again.",
      );
      recognitionRef.current = null;
    }
  }, [
    languageId,
    pushToTextarea,
    scheduleRestart,
    stopRecognition,
  ]);

  const pauseListening = useCallback(() => {
    listeningIntentRef.current = false;
    stopRecognition();
    setStatus("paused");
    pushToTextarea();
  }, [pushToTextarea, stopRecognition]);

  const finishListening = useCallback(() => {
    listeningIntentRef.current = false;
    pushToTextarea();
    stopRecognition();
    closeModal(false);
  }, [closeModal, pushToTextarea, stopRecognition]);

  const cancelListening = useCallback(() => {
    closeModal(true);
  }, [closeModal]);

  const changeLanguage = useCallback(
    (id: SpeechLanguageId) => {
      setLanguageId(id);
      setStoredSpeechLanguage(id);
      if (status === "listening") {
        pauseListening();
      }
    },
    [pauseListening, status],
  );

  useEffect(() => {
    return () => {
      stopRecognition();
    };
  }, [stopRecognition]);

  return {
    isModalOpen,
    isSupported,
    status,
    languageId,
    errorMessage,
    livePreview,
    openModal,
    closeModal,
    startListening,
    pauseListening,
    finishListening,
    cancelListening,
    changeLanguage,
  };
}
