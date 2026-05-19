"use client";

import { useState, useCallback } from "react";
import { TimeSlot } from "../../lib/sleep-calculator";

interface ResultCardProps {
  slot: TimeSlot;
  isBest?: boolean;
  formatTime: (d: Date) => string;
}

export function ResultCard({ slot, isBest = false, formatTime }: ResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(formatTime(slot.time));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silently fail if clipboard API is not available
    }
  }, [formatTime, slot.time]);

  return (
    <div
      role="listitem"
      className={`
        relative p-4 rounded-xl
        bg-card border
        transition-all duration-300 ease-out
        animate-fade-in
        ${isBest
          ? "border-purple-500/50 shadow-lg shadow-purple-500/10 scale-105 bg-gradient-to-br from-card via-card to-purple-500/5"
          : "border-border hover:border-purple-500/30 hover:shadow-md"
        }
      `}
      style={{
        animationDelay: `${isBest ? 0 : 100}ms`,
      }}
    >
      {/* Best badge */}
      {isBest && (
        <div className="absolute -top-2 left-4 px-2 py-0.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-semibold rounded-full shadow-sm">
          Best
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        {/* Time display */}
        <div className="flex-1 min-w-0">
          <div
            className={`
              font-bold tracking-tight text-foreground
              ${isBest ? "text-2xl" : "text-xl"}
            `}
          >
            {formatTime(slot.time)}
          </div>

          {/* Cycles and duration */}
          <div className="text-sm text-muted-foreground mt-1">
            {slot.cycles} cycles · {slot.duration} sleep
          </div>

          {/* Time window */}
          <div className="text-xs text-muted-foreground/70 mt-0.5">
            ±10 min
          </div>
        </div>

        {/* Copy button */}
        <button
          type="button"
          onClick={handleCopy}
          className={`
            flex-shrink-0 p-2 rounded-lg
            transition-all duration-200
            focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 focus-visible:ring-offset-card
            ${copied
              ? "bg-green-500/10 text-green-500"
              : "bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80"
            }
          `}
          aria-label={copied ? "Copied to clipboard" : "Copy time to clipboard"}
        >
          {copied ? (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
