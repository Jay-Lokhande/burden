"use client";

import { MAX_VENT_CHARS } from "@/lib/constants";
import { isSpeechRecognitionSupported } from "@/lib/speech-utils";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { VoiceListeningModal } from "./VoiceListeningModal";

interface VoiceInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  reducedMotion?: boolean;
  onVoiceUsed?: () => void;
}

function MicIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3a3 3 0 00-3 3v6a3 3 0 006 0V6a3 3 0 00-3-3z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 11v1a6 6 0 0012 0v-1M12 18v3"
      />
    </svg>
  );
}

export function VoiceInput({
  value,
  onChange,
  disabled = false,
  reducedMotion = false,
  onVoiceUsed,
}: VoiceInputProps) {
  const speech = useSpeechRecognition({
    onTranscript: onChange,
    maxLength: MAX_VENT_CHARS,
  });

  const handleOpen = () => {
    onVoiceUsed?.();
    speech.openModal(value);

    // Start in the same click gesture (required by Chrome for mic permission)
    if (isSpeechRecognitionSupported()) {
      speech.startListening();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        disabled={disabled}
        aria-label="Speak your thoughts"
        className="group/mic absolute right-4 bottom-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 text-[var(--text-muted)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--border-focus)] hover:text-[var(--accent-warm)] hover:shadow-[0_0_20px_var(--accent-glow)] active:scale-95 disabled:pointer-events-none disabled:opacity-0 sm:right-5 sm:bottom-5"
      >
        <MicIcon className="h-[18px] w-[18px] transition-transform duration-300 group-hover/mic:scale-110" />
      </button>

      <VoiceListeningModal
        open={speech.isModalOpen}
        status={speech.status}
        languageId={speech.languageId}
        errorMessage={speech.errorMessage}
        livePreview={speech.livePreview}
        isSupported={speech.isSupported}
        reducedMotion={reducedMotion}
        onLanguageChange={speech.changeLanguage}
        onStart={speech.startListening}
        onPause={speech.pauseListening}
        onDone={speech.finishListening}
        onCancel={speech.cancelListening}
      />
    </>
  );
}
