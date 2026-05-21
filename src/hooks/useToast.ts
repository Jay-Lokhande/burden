"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const TOAST_DURATION_MS = 2800;

export function useToast() {
  const [message, setMessage] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    setVisible(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setMessage(null), 300);
  }, []);

  const show = useCallback(
    (text: string) => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      setMessage(text);
      requestAnimationFrame(() => setVisible(true));

      timeoutRef.current = setTimeout(dismiss, TOAST_DURATION_MS);
    },
    [dismiss],
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return { message, visible, show, dismiss };
}
