"use client";

import { useCallback, useRef, useState } from "react";
import { createId } from "@/lib/release-room";
import type { ScribbleStroke } from "@/types/release-room";

interface RageScribbleLayerProps {
  active: boolean;
  onStroke: () => void;
}

export function RageScribbleLayer({ active, onStroke }: RageScribbleLayerProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [strokes, setStrokes] = useState<ScribbleStroke[]>([]);
  const [livePoints, setLivePoints] = useState<string>("");
  const isDrawing = useRef(false);

  const toLocal = useCallback((clientX: number, clientY: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * 100,
      y: ((clientY - rect.top) / rect.height) * 100,
    };
  }, []);

  const finishStroke = useCallback(() => {
    if (!livePoints) {
      isDrawing.current = false;
      return;
    }
    const id = createId();
    setStrokes((prev) => [...prev.slice(-24), { id, points: livePoints }]);
    setLivePoints("");
    onStroke();
    isDrawing.current = false;
    window.setTimeout(
      () => setStrokes((prev) => prev.filter((s) => s.id !== id)),
      8000,
    );
  }, [livePoints, onStroke]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!active) return;
    const pt = toLocal(e.clientX, e.clientY);
    if (!pt) return;
    isDrawing.current = true;
    setLivePoints(`${pt.x},${pt.y}`);
    (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDrawing.current) return;
    const pt = toLocal(e.clientX, e.clientY);
    if (!pt) return;
    setLivePoints((prev) => `${prev} ${pt.x},${pt.y}`);
  };

  const handlePointerUp = () => {
    if (isDrawing.current) finishStroke();
  };

  if (!active) return null;

  return (
    <svg
      ref={svgRef}
      className="release-scribble-layer absolute inset-0 z-20 touch-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      aria-hidden
    >
      {strokes.map((stroke) => (
        <polyline
          key={stroke.id}
          points={stroke.points}
          fill="none"
          stroke="rgba(196, 168, 130, 0.35)"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="release-scribble-stroke"
        />
      ))}
      {livePoints && (
        <polyline
          points={livePoints}
          fill="none"
          stroke="rgba(196, 168, 130, 0.55)"
          strokeWidth="1"
          strokeLinecap="round"
          className="release-scribble-live"
        />
      )}
    </svg>
  );
}
