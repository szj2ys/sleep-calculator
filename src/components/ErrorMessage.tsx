"use client";

import { useEffect, useState } from "react";

interface ErrorMessageProps {
  message: string | null;
  onDismiss: () => void;
}

const AUTO_DISMISS_DELAY = 5000;

export function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  useEffect(() => {
    if (message) {
      setIsVisible(true);
      setIsShaking(true);
      const shakeTimer = setTimeout(() => setIsShaking(false), 300);

      const autoDismissTimer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onDismiss, 200);
      }, AUTO_DISMISS_DELAY);

      return () => {
        clearTimeout(shakeTimer);
        clearTimeout(autoDismissTimer);
      };
    } else {
      setIsVisible(false);
    }
  }, [message, onDismiss]);

  if (!message) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-live="polite"
      className={`
        rounded-lg border border-red-500/50 bg-red-500/10 px-4 py-3
        text-sm font-medium text-red-500
        transition-all duration-200
        ${isVisible ? "opacity-100" : "opacity-0"}
        ${isShaking ? "animate-shake" : ""}
      `}
    >
      {message}
    </div>
  );
}
