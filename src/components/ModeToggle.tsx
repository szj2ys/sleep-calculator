"use client";

import { useCallback, useRef } from "react";

export type Mode = "wakeUp" | "fallAsleep";

interface ModeToggleProps {
  mode: Mode;
  onChange: (mode: Mode) => void;
  disabled?: boolean;
}

const MODES: { value: Mode; label: string }[] = [
  { value: "wakeUp", label: "I want to wake up at..." },
  { value: "fallAsleep", label: "I want to fall asleep at..." },
];

export function ModeToggle({ mode, onChange, disabled = false }: ModeToggleProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (disabled) return;

      const currentIndex = MODES.findIndex((m) => m.value === mode);

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        const newIndex = currentIndex > 0 ? currentIndex - 1 : MODES.length - 1;
        onChange(MODES[newIndex].value);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        const newIndex = currentIndex < MODES.length - 1 ? currentIndex + 1 : 0;
        onChange(MODES[newIndex].value);
      }
    },
    [mode, onChange, disabled]
  );

  const activeIndex = MODES.findIndex((m) => m.value === mode);

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label="Select calculation mode"
      className={`
        relative inline-flex w-full md:w-auto
        bg-[#12121a] rounded-full p-1
        ring-1 ring-white/[0.06]
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
      onKeyDown={handleKeyDown}
    >
      {/* Sliding pill indicator */}
      <div
        className="
          absolute top-1 bottom-1
          bg-[#3b82f6] rounded-full
          mode-toggle-pill
          pointer-events-none
        "
        style={{
          width: `calc((100% - 8px) / ${MODES.length})`,
          left: `calc(4px + (100% - 8px) * ${activeIndex} / ${MODES.length})`,
        }}
        aria-hidden="true"
      />

      {MODES.map(({ value, label }) => (
        <button
          key={value}
          role="tab"
          aria-selected={mode === value}
          tabIndex={disabled ? -1 : 0}
          disabled={disabled}
          onClick={() => !disabled && onChange(value)}
          className={`
            relative z-10 flex-1 md:flex-initial
            px-4 py-2 md:px-6
            text-sm font-medium
            rounded-full
            transition-colors duration-200
            focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12121a]
            ${mode === value ? "text-white" : "text-[#94a3b8] hover:text-foreground"}
            ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
          `}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
