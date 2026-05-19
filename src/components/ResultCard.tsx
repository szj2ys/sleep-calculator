"use client";

import { useState, useCallback } from "react";
import { TimeSlot } from "../../lib/sleep-calculator";

interface ResultCardProps {
  slot: TimeSlot;
  isBest?: boolean;
  formatTime: (d: Date) => string;
  index?: number;
}

export function ResultCard({ slot, isBest = false, formatTime, index = 0 }: ResultCardProps) {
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
        result-card animate-fade-in
        ${isBest ? "scale-105" : ""}
      `}
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >
      {/* Outer shell - Double bezel design */}
      <div
        className={`
          relative
          rounded-2xl p-1
          ring-1 ring-white/[0.06]
          shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]
          ${isBest
            ? "bg-gradient-to-br from-[#3b82f6]/20 via-[#12121a] to-[#12121a]"
            : "bg-[#12121a]"
          }
        `}
      >
        {/* Inner core */}
        <div
          className={`
            relative
            bg-[#12121a]
            rounded-[calc(2rem-4px)]
            p-5
            ${isBest ? "shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" : ""}
          `}
        >
          {/* Best badge */}
          {isBest && (
            <div className="absolute -top-3 left-5 px-2.5 py-0.5 bg-[#3b82f6] text-white text-xs font-semibold rounded-full shadow-sm">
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
              <div className="text-sm text-[#94a3b8] mt-1">
                {slot.cycles} cycles · {slot.duration} sleep
              </div>

              {/* Time window */}
              <div className="text-xs text-[#94a3b8]/70 mt-0.5">
                ±10 min
              </div>
            </div>

            {/* Copy button */}
            <button
              type="button"
              onClick={handleCopy}
              className={`
                flex-shrink-0 p-2.5 rounded-xl
                btn-interactive
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12121a]
                ${copied
                  ? "bg-green-500/10 text-green-500"
                  : "bg-[#1e1e2e] text-[#94a3b8] hover:text-foreground hover:bg-[#252532]"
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
      </div>
    </div>
  );
}
