"use client";

import {
  useCallback,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  ANGRY_QUICK_WORDS,
  createId,
  getMoodConfig,
  QUICK_NOTE_PHRASES,
  randomInRange,
} from "@/lib/release-room";
import { useReleaseSession } from "@/hooks/useReleaseSession";
import type {
  FloatingWord,
  FrustrationNote,
  ReleaseRoomSession,
  StressBubble,
  TapRipple,
} from "@/types/release-room";
import { RageScribbleLayer } from "./RageScribbleLayer";
import { SilhouetteFigure } from "./SilhouetteFigure";
import { StressReleaseMeter } from "./StressReleaseMeter";

interface ReleaseSpaceProps {
  session: ReleaseRoomSession;
  reducedMotion?: boolean;
  onComplete: () => void;
}

function spawnBubbles(count: number): StressBubble[] {
  return Array.from({ length: count }, () => ({
    id: createId(),
    x: randomInRange(8, 88),
    y: randomInRange(12, 75),
    size: randomInRange(36, 56),
  }));
}

export function ReleaseSpace({
  session,
  reducedMotion = false,
  onComplete,
}: ReleaseSpaceProps) {
  const moodConfig = getMoodConfig(session.mood);
  const {
    meter,
    secondsLeft,
    registerRelease,
    endSession,
    canRestEarly,
    config,
  } = useReleaseSession({ mood: session.mood, onSessionEnd: onComplete });

  const arenaRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    noteId: string;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const [words, setWords] = useState<FloatingWord[]>([]);
  const [notes, setNotes] = useState<FrustrationNote[]>([]);
  const [bubbles, setBubbles] = useState<StressBubble[]>(() =>
    spawnBubbles(config.initialBubbles),
  );
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const [bursts, setBursts] = useState<{ id: string; x: number; y: number }[]>(
    [],
  );
  const [wordInput, setWordInput] = useState("");
  const [tapped, setTapped] = useState(false);
  const [throwingId, setThrowingId] = useState<string | null>(null);
  const [throwingWordId, setThrowingWordId] = useState<string | null>(null);

  const addWord = useCallback(
    (text: string, hardThrow = config.hardWordThrow) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const id = createId();
      setWords((prev) => [
        ...prev,
        {
          id,
          text: trimmed,
          x: randomInRange(15, 75),
          y: randomInRange(20, 55),
          hardThrow,
        },
      ]);
      registerRelease();
      if (hardThrow) {
        setThrowingWordId(id);
        window.setTimeout(() => {
          setWords((prev) => prev.filter((w) => w.id !== id));
          setThrowingWordId(null);
        }, reducedMotion ? 280 : 720);
      } else {
        window.setTimeout(
          () => setWords((prev) => prev.filter((w) => w.id !== id)),
          reducedMotion ? 2000 : 5000,
        );
      }
    },
    [config.hardWordThrow, registerRelease, reducedMotion],
  );

  const addNote = useCallback(
    (text: string) => {
      setNotes((prev) => [
        ...prev,
        {
          id: createId(),
          text,
          x: randomInRange(10, 70),
          y: randomInRange(25, 60),
          rotation: randomInRange(-8, 8),
        },
      ]);
      registerRelease();
    },
    [registerRelease],
  );

  const handleSilhouetteTap = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const rect = arenaRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      const id = createId();
      setRipples((prev) => [
        ...prev,
        { id, x, y, strong: config.strongTap },
      ]);
      setTapped(true);
      registerRelease();
      window.setTimeout(() => setTapped(false), config.strongTap ? 180 : 280);
      window.setTimeout(
        () => setRipples((prev) => prev.filter((r) => r.id !== id)),
        reducedMotion ? 400 : config.strongTap ? 700 : 900,
      );
    },
    [config.strongTap, registerRelease, reducedMotion],
  );

  const burstBubble = useCallback(
    (bubble: StressBubble) => {
      const burstId = createId();
      setBursts((prev) => [
        ...prev,
        { id: burstId, x: bubble.x, y: bubble.y },
      ]);
      setBubbles((prev) => prev.filter((b) => b.id !== bubble.id));
      registerRelease();
      window.setTimeout(
        () => setBursts((prev) => prev.filter((b) => b.id !== burstId)),
        reducedMotion ? 300 : config.strongTap ? 550 : 700,
      );
      window.setTimeout(() => {
        setBubbles((prev) => {
          if (prev.length >= config.initialBubbles) return prev;
          return [
            ...prev,
            {
              id: createId(),
              x: randomInRange(8, 88),
              y: randomInRange(12, 75),
              size: randomInRange(36, 56),
            },
          ];
        });
      }, 1000);
    },
    [config.initialBubbles, config.strongTap, registerRelease, reducedMotion],
  );

  const onNotePointerDown = useCallback(
    (noteId: string, e: ReactPointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const note = notes.find((n) => n.id === noteId);
      if (!note) return;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      dragRef.current = {
        noteId,
        startX: e.clientX,
        startY: e.clientY,
        originX: note.x,
        originY: note.y,
      };
    },
    [notes],
  );

  const onNotePointerMove = useCallback((e: ReactPointerEvent) => {
    const drag = dragRef.current;
    const rect = arenaRef.current?.getBoundingClientRect();
    if (!drag || !rect) return;
    const dx = ((e.clientX - drag.startX) / rect.width) * 100;
    const dy = ((e.clientY - drag.startY) / rect.height) * 100;
    setNotes((prev) =>
      prev.map((n) =>
        n.id === drag.noteId
          ? {
              ...n,
              x: Math.min(92, Math.max(2, drag.originX + dx)),
              y: Math.min(88, Math.max(5, drag.originY + dy)),
            }
          : n,
      ),
    );
  }, []);

  const onNotePointerUp = useCallback(
    (e: ReactPointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;

      const throwDx = e.clientX - drag.startX;
      const throwDy = e.clientY - drag.startY;
      const throwDist = Math.hypot(throwDx, throwDy);
      const note = notes.find((n) => n.id === drag.noteId);
      const thrown =
        note &&
        (note.x < 2 ||
          note.x > 94 ||
          note.y < 8 ||
          note.y > 88 ||
          throwDist > config.throwDistancePx);

      if (thrown) {
        setThrowingId(drag.noteId);
        registerRelease();
        window.setTimeout(() => {
          setNotes((prev) => prev.filter((n) => n.id !== drag.noteId));
          setThrowingId(null);
        }, reducedMotion ? 200 : config.hardWordThrow ? 480 : 650);
      }

      dragRef.current = null;
    },
    [notes, config.throwDistancePx, config.hardWordThrow, registerRelease, reducedMotion],
  );

  const moodLabel =
    session.mood.charAt(0).toUpperCase() + session.mood.slice(1);

  return (
    <section className="flex w-full flex-col">
      <header className="mb-4 space-y-4 sm:mb-6">
        <div className="flex items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <span className="tracking-[0.12em] uppercase">
            {moodLabel} · symbolic only
          </span>
          <span className="tabular-nums">
            {secondsLeft}s left
          </span>
        </div>
        <h2 className="privacy-sensitive text-center font-[family-name:var(--font-cormorant)] text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
          {session.name}
        </h2>
        <StressReleaseMeter level={meter} moodLabel={moodLabel} />
        <p className="text-center text-xs text-[var(--text-secondary)]">
          {config.hint}
        </p>
      </header>

      <div
        ref={arenaRef}
        className={`release-arena relative mx-auto aspect-[4/5] w-full max-w-md touch-none select-none overflow-hidden rounded-3xl border border-[var(--border-subtle)] ${config.arenaTone}`}
      >
        <div className="release-arena-mist pointer-events-none absolute inset-0" aria-hidden />

        <RageScribbleLayer
          active={config.scribbleEnabled}
          onStroke={registerRelease}
        />

        {bubbles.map((bubble) => (
          <button
            key={bubble.id}
            type="button"
            className={`release-bubble absolute z-10 rounded-full border border-[rgba(196,168,130,0.25)] bg-[rgba(196,168,130,0.06)] ${
              reducedMotion ? "" : "release-bubble-float"
            } ${config.strongTap ? "release-bubble--intense" : ""}`}
            style={{
              left: `${bubble.x}%`,
              top: `${bubble.y}%`,
              width: bubble.size,
              height: bubble.size,
              transform: "translate(-50%, -50%)",
            }}
            onClick={() => burstBubble(bubble)}
            aria-label="Burst a stress bubble"
          />
        ))}

        {bursts.map((burst) => (
          <span
            key={burst.id}
            className={`release-burst pointer-events-none absolute z-10 ${
              reducedMotion ? "" : config.strongTap ? "release-burst-animate-intense" : "release-burst-animate"
            }`}
            style={{
              left: `${burst.x}%`,
              top: `${burst.y}%`,
            }}
            aria-hidden
          />
        ))}

        {words.map((word) => (
          <span
            key={word.id}
            className={`release-floating-word privacy-sensitive pointer-events-none absolute z-10 font-[family-name:var(--font-cormorant)] text-lg text-[var(--accent-warm)]/90 ${
              throwingWordId === word.id
                ? reducedMotion
                  ? "opacity-0"
                  : "release-word-sling"
                : reducedMotion
                  ? "opacity-0"
                  : "release-word-drift"
            }`}
            style={{ left: `${word.x}%`, top: `${word.y}%` }}
          >
            {word.text}
          </span>
        ))}

        {notes.map((note) => (
          <div
            key={note.id}
            role="button"
            tabIndex={0}
            onPointerDown={(e) => onNotePointerDown(note.id, e)}
            onPointerMove={onNotePointerMove}
            onPointerUp={onNotePointerUp}
            onPointerCancel={onNotePointerUp}
            className={`release-note privacy-sensitive absolute z-10 cursor-grab touch-none rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--text-secondary)] shadow-[0_4px_20px_rgba(0,0,0,0.25)] active:cursor-grabbing ${
              throwingId === note.id
                ? reducedMotion
                  ? "opacity-0"
                  : config.hardWordThrow
                    ? "release-note-throw-angry"
                    : "release-note-throw"
                : ""
            }`}
            style={{
              left: `${note.x}%`,
              top: `${note.y}%`,
              transform: `translate(-50%, -50%) rotate(${note.rotation}deg)`,
            }}
          >
            {note.text}
          </div>
        ))}

        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className={`release-ripple pointer-events-none absolute z-10 ${
              reducedMotion
                ? ""
                : ripple.strong
                  ? "release-ripple-expand-strong"
                  : "release-ripple-expand"
            }`}
            style={{
              left: `${ripple.x}%`,
              top: `${ripple.y}%`,
            }}
            aria-hidden
          />
        ))}

        <div
          className="release-silhouette-zone absolute inset-x-0 bottom-[8%] z-[15] flex justify-center"
          onPointerDown={handleSilhouetteTap}
          role="presentation"
          aria-label={
            config.strongTap
              ? "Symbolic tap release area"
              : "Gentle symbolic tap area"
          }
        >
          <SilhouetteFigure
            type={session.silhouette}
            className={`h-[52%] max-h-[220px] w-auto opacity-90 ${
              config.strongTap ? "release-silhouette--intense" : ""
            }`}
            tapped={tapped}
            strongTap={config.strongTap}
          />
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {config.scribbleEnabled && (
          <p className="text-center text-xs text-[var(--accent-warm)]/80">
            Scribble on the room to release — abstract marks only
          </p>
        )}

        <div className="flex gap-2">
          <input
            type="text"
            value={wordInput}
            onChange={(e) => setWordInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addWord(wordInput);
                setWordInput("");
              }
            }}
            placeholder={
              config.hardWordThrow
                ? "Sling a word off the room…"
                : "Write a word onto the room…"
            }
            className="privacy-sensitive min-w-0 flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-focus)]"
          />
          <button
            type="button"
            onClick={() => {
              addWord(wordInput);
              setWordInput("");
            }}
            className="shrink-0 rounded-xl border border-[var(--border-subtle)] px-4 py-3 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--border-focus)]"
          >
            {config.hardWordThrow ? "Sling" : "Place"}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {QUICK_NOTE_PHRASES.map((phrase) => (
            <button
              key={phrase}
              type="button"
              onClick={() => addNote(phrase)}
              className="rounded-full border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-focus)] hover:text-[var(--text-secondary)]"
            >
              + {phrase}
            </button>
          ))}
          {config.hardWordThrow &&
            ANGRY_QUICK_WORDS.map((word) => (
              <button
                key={word}
                type="button"
                onClick={() => addWord(word, true)}
                className="rounded-full border border-[rgba(196,168,130,0.35)] px-3 py-1.5 text-xs text-[var(--accent-warm)]/90 transition-colors hover:border-[var(--border-focus)]"
              >
                sling {word}
              </button>
            ))}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--text-muted)]">
            {canRestEarly
              ? "When you feel ready, rest."
              : "Keep releasing — the meter will guide you"}
          </p>
          <button
            type="button"
            onClick={endSession}
            disabled={!canRestEarly}
            className="rounded-xl border border-[var(--border-focus)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all hover:shadow-[0_0_20px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            Enough for today
          </button>
        </div>
      </div>
    </section>
  );
}
