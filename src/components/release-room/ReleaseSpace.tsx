"use client";

import {
  useCallback,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  createId,
  MIN_RELEASE_ACTIONS,
  QUICK_NOTE_PHRASES,
  randomInRange,
} from "@/lib/release-room";
import type {
  FloatingWord,
  FrustrationNote,
  ReleaseRoomSession,
  StressBubble,
  TapRipple,
} from "@/types/release-room";
import { SilhouetteFigure } from "./SilhouetteFigure";

interface ReleaseSpaceProps {
  session: ReleaseRoomSession;
  reducedMotion?: boolean;
  onComplete: () => void;
}

const INITIAL_BUBBLES = 6;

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
  const arenaRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    noteId: string;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
  } | null>(null);

  const [words, setWords] = useState<FloatingWord[]>([]);
  const [notes, setNotes] = useState<FrustrationNote[]>([]);
  const [bubbles, setBubbles] = useState<StressBubble[]>(() =>
    spawnBubbles(INITIAL_BUBBLES),
  );
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const [bursts, setBursts] = useState<{ id: string; x: number; y: number }[]>(
    [],
  );
  const [wordInput, setWordInput] = useState("");
  const [tapped, setTapped] = useState(false);
  const [actionCount, setActionCount] = useState(0);
  const [throwingId, setThrowingId] = useState<string | null>(null);

  const registerAction = useCallback(() => {
    setActionCount((c) => c + 1);
  }, []);

  const addWord = useCallback(() => {
    const text = wordInput.trim();
    if (!text) return;
    const id = createId();
    setWords((prev) => [
      ...prev,
      {
        id,
        text,
        x: randomInRange(15, 75),
        y: randomInRange(20, 55),
      },
    ]);
    setWordInput("");
    registerAction();
    window.setTimeout(
      () => setWords((prev) => prev.filter((w) => w.id !== id)),
      reducedMotion ? 2000 : 5000,
    );
  }, [wordInput, registerAction, reducedMotion]);

  const addNote = useCallback((text: string) => {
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
    registerAction();
  }, [registerAction]);

  const handleSilhouetteTap = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const rect = arenaRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      const id = createId();
      setRipples((prev) => [...prev, { id, x, y }]);
      setTapped(true);
      registerAction();
      window.setTimeout(() => setTapped(false), 280);
      window.setTimeout(
        () => setRipples((prev) => prev.filter((r) => r.id !== id)),
        reducedMotion ? 400 : 900,
      );
    },
    [registerAction, reducedMotion],
  );

  const burstBubble = useCallback(
    (bubble: StressBubble) => {
      const burstId = createId();
      setBursts((prev) => [
        ...prev,
        { id: burstId, x: bubble.x, y: bubble.y },
      ]);
      setBubbles((prev) => prev.filter((b) => b.id !== bubble.id));
      registerAction();
      window.setTimeout(
        () => setBursts((prev) => prev.filter((b) => b.id !== burstId)),
        reducedMotion ? 300 : 700,
      );
      window.setTimeout(() => {
        setBubbles((prev) => {
          if (prev.length >= INITIAL_BUBBLES) return prev;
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
      }, 1200);
    },
    [registerAction, reducedMotion],
  );

  const onNotePointerDown = useCallback(
    (noteId: string, e: ReactPointerEvent) => {
      e.preventDefault();
      const note = notes.find((n) => n.id === noteId);
      if (!note) return;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      dragRef.current = {
        noteId,
        startX: e.clientX,
        startY: e.clientY,
        originX: note.x,
        originY: note.y,
        lastX: e.clientX,
        lastY: e.clientY,
        lastTime: Date.now(),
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
    drag.lastX = e.clientX;
    drag.lastY = e.clientY;
    drag.lastTime = Date.now();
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
      const rect = arenaRef.current?.getBoundingClientRect();
      if (!drag || !rect) return;

      const throwDx = e.clientX - drag.startX;
      const throwDy = e.clientY - drag.startY;
      const throwDist = Math.hypot(throwDx, throwDy);
      const note = notes.find((n) => n.id === drag.noteId);
      const offScreen =
        note &&
        (note.x < 2 ||
          note.x > 94 ||
          note.y < 8 ||
          note.y > 88 ||
          throwDist > 72);

      if (offScreen) {
        setThrowingId(drag.noteId);
        registerAction();
        window.setTimeout(() => {
          setNotes((prev) => prev.filter((n) => n.id !== drag.noteId));
          setThrowingId(null);
        }, reducedMotion ? 200 : 650);
      }

      dragRef.current = null;
    },
    [notes, registerAction, reducedMotion],
  );

  const canFinish = actionCount >= MIN_RELEASE_ACTIONS;

  return (
    <section className="flex w-full flex-col">
      <header className="mb-4 text-center sm:mb-6">
        <p className="text-xs tracking-[0.12em] text-[var(--text-muted)] uppercase">
          Symbolic release
        </p>
        <h2 className="privacy-sensitive mt-1 font-[family-name:var(--font-cormorant)] text-xl font-medium text-[var(--text-primary)] sm:text-2xl">
          {session.name}
        </h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Write, tap gently, burst bubbles, throw notes away
        </p>
      </header>

      <div
        ref={arenaRef}
        className="release-arena relative mx-auto aspect-[4/5] w-full max-w-md touch-none select-none overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="release-arena-mist pointer-events-none absolute inset-0" aria-hidden />

        {bubbles.map((bubble) => (
          <button
            key={bubble.id}
            type="button"
            className={`release-bubble absolute rounded-full border border-[rgba(196,168,130,0.25)] bg-[rgba(196,168,130,0.06)] ${
              reducedMotion ? "" : "release-bubble-float"
            }`}
            style={{
              left: `${bubble.x}%`,
              top: `${bubble.y}%`,
              width: bubble.size,
              height: bubble.size,
              transform: "translate(-50%, -50%)",
            }}
            onClick={() => burstBubble(bubble)}
            aria-label="Release a stress bubble"
          />
        ))}

        {bursts.map((burst) => (
          <span
            key={burst.id}
            className={`release-burst pointer-events-none absolute ${
              reducedMotion ? "" : "release-burst-animate"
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
            className={`release-floating-word privacy-sensitive pointer-events-none absolute font-[family-name:var(--font-cormorant)] text-lg text-[var(--accent-warm)]/90 ${
              reducedMotion ? "opacity-0" : "release-word-drift"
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
            className={`release-note privacy-sensitive absolute cursor-grab touch-none rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs text-[var(--text-secondary)] shadow-[0_4px_20px_rgba(0,0,0,0.25)] active:cursor-grabbing ${
              throwingId === note.id
                ? reducedMotion
                  ? "opacity-0"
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
            className={`release-ripple pointer-events-none absolute ${
              reducedMotion ? "" : "release-ripple-expand"
            }`}
            style={{
              left: `${ripple.x}%`,
              top: `${ripple.y}%`,
            }}
            aria-hidden
          />
        ))}

        <div
          className="release-silhouette-zone absolute inset-x-0 bottom-[8%] flex justify-center"
          onPointerDown={handleSilhouetteTap}
          role="presentation"
          aria-label="Gentle symbolic tap area"
        >
          <SilhouetteFigure
            type={session.silhouette}
            className="h-[52%] max-h-[220px] w-auto opacity-90"
            tapped={tapped}
          />
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={wordInput}
            onChange={(e) => setWordInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addWord();
            }}
            placeholder="Write a word onto the room…"
            className="privacy-sensitive min-w-0 flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-focus)]"
          />
          <button
            type="button"
            onClick={addWord}
            className="shrink-0 rounded-xl border border-[var(--border-subtle)] px-4 py-3 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--border-focus)]"
          >
            Place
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
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[var(--text-muted)]">
            {canFinish
              ? "When you feel ready, rest."
              : `${MIN_RELEASE_ACTIONS - actionCount} more gentle release${actionCount === MIN_RELEASE_ACTIONS - 1 ? "" : "s"} to unlock rest`}
          </p>
          <button
            type="button"
            onClick={onComplete}
            disabled={!canFinish}
            className="rounded-xl border border-[var(--border-focus)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all hover:shadow-[0_0_20px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            Enough for today
          </button>
        </div>
      </div>
    </section>
  );
}
