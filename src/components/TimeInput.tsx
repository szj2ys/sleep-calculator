"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface TimeInputProps {
  value: Date | null;
  onChange: (time: Date) => void;
  disabled?: boolean;
  locale?: string;
}

interface TimeState {
  hours: number;
  minutes: number;
  isPM: boolean;
}

const COMMON_TIMES = [
  { label: "10 PM", hours: 22, minutes: 0 },
  { label: "11 PM", hours: 23, minutes: 0 },
  { label: "12 AM", hours: 0, minutes: 0 },
  { label: "6 AM", hours: 6, minutes: 0 },
  { label: "7 AM", hours: 7, minutes: 0 },
  { label: "8 AM", hours: 8, minutes: 0 },
];

function is12HourFormat(locale: string): boolean {
  const formatter = new Intl.DateTimeFormat(locale, { hour: "numeric" });
  const hourPart = formatter.formatToParts(new Date(2023, 0, 1, 13, 0));
  return hourPart.some((part) => part.type === "dayPeriod");
}

function parseDateToTimeState(date: Date | null, is12Hour: boolean): TimeState {
  if (!date) {
    const now = new Date();
    const hours24 = now.getHours();
    const isPM = hours24 >= 12;
    const hours12 = hours24 % 12 || 12;
    return {
      hours: is12Hour ? hours12 : hours24,
      minutes: Math.floor(now.getMinutes() / 5) * 5,
      isPM,
    };
  }
  const hours24 = date.getHours();
  const isPM = hours24 >= 12;
  const hours12 = hours24 % 12 || 12;
  return {
    hours: is12Hour ? hours12 : hours24,
    minutes: date.getMinutes(),
    isPM,
  };
}

function createDateFromTimeState(state: TimeState, is12Hour: boolean): Date {
  const date = new Date();
  let hours = state.hours;

  if (is12Hour) {
    if (hours === 12 && !state.isPM) {
      hours = 0;
    } else if (hours === 12 && state.isPM) {
      hours = 12;
    } else if (state.isPM) {
      hours += 12;
    }
  }

  date.setHours(hours, state.minutes, 0, 0);
  return date;
}

function formatDisplayHours(hours: number, is12Hour: boolean): string {
  if (!is12Hour) {
    return hours.toString().padStart(2, "0");
  }
  const displayHours = hours % 12 || 12;
  return displayHours.toString().padStart(2, "0");
}

function formatDisplayMinutes(minutes: number): string {
  return minutes.toString().padStart(2, "0");
}

export function TimeInput({
  value,
  onChange,
  disabled = false,
  locale = "en-US",
}: TimeInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [timeState, setTimeState] = useState<TimeState>(() =>
    parseDateToTimeState(value, is12HourFormat(locale))
  );
  const [is12Hour, setIs12Hour] = useState(() => is12HourFormat(locale));
  const containerRef = useRef<HTMLDivElement>(null);
  const hourInputRef = useRef<HTMLInputElement>(null);
  const minuteInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIs12Hour(is12HourFormat(locale));
  }, [locale]);

  useEffect(() => {
    if (value) {
      setTimeState(parseDateToTimeState(value, is12Hour));
    }
  }, [value, is12Hour]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleHoursChange = useCallback(
    (newHours: number) => {
      let normalizedHours = newHours;
      if (is12Hour) {
        if (normalizedHours > 12) normalizedHours = 1;
        if (normalizedHours < 1) normalizedHours = 12;
      } else {
        if (normalizedHours > 23) normalizedHours = 0;
        if (normalizedHours < 0) normalizedHours = 23;
      }

      const newState = { ...timeState, hours: normalizedHours };
      setTimeState(newState);
      onChange(createDateFromTimeState(newState, is12Hour));
    },
    [timeState, is12Hour, onChange]
  );

  const handleMinutesChange = useCallback(
    (newMinutes: number) => {
      let normalizedMinutes = newMinutes;
      if (normalizedMinutes > 59) {
        normalizedMinutes = 0;
        handleHoursChange(timeState.hours + 1);
        return;
      } else if (normalizedMinutes < 0) {
        normalizedMinutes = 55;
        handleHoursChange(timeState.hours - 1);
        return;
      } else {
        normalizedMinutes = Math.floor(normalizedMinutes / 5) * 5;
      }

      const newState = { ...timeState, minutes: normalizedMinutes };
      setTimeState(newState);
      onChange(createDateFromTimeState(newState, is12Hour));
    },
    [timeState, is12Hour, handleHoursChange, onChange]
  );

  const handleToggleAMPM = useCallback(() => {
    const newState = { ...timeState, isPM: !timeState.isPM };
    setTimeState(newState);
    onChange(createDateFromTimeState(newState, is12Hour));
  }, [timeState, is12Hour, onChange]);

  const handleSetNow = useCallback(() => {
    const now = new Date();
    const hours24 = now.getHours();
    const isPM = hours24 >= 12;
    const hours12 = hours24 % 12 || 12;
    const newState = {
      hours: is12Hour ? hours12 : hours24,
      minutes: Math.floor(now.getMinutes() / 5) * 5,
      isPM,
    };
    setTimeState(newState);
    onChange(createDateFromTimeState(newState, is12Hour));
  }, [is12Hour, onChange]);

  const handlePresetClick = useCallback(
    (preset: { hours: number; minutes: number }) => {
      const hours24 = preset.hours;
      const isPM = hours24 >= 12;
      const hours12 = hours24 % 12 || 12;
      const newState = {
        hours: is12Hour ? hours12 : hours24,
        minutes: preset.minutes,
        isPM,
      };
      setTimeState(newState);
      onChange(createDateFromTimeState(newState, is12Hour));
    },
    [onChange, is12Hour]
  );

  const handleHourKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (disabled) return;

      switch (e.key) {
        case "ArrowUp":
          e.preventDefault();
          handleHoursChange(timeState.hours + 1);
          break;
        case "ArrowDown":
          e.preventDefault();
          handleHoursChange(timeState.hours - 1);
          break;
        case "Tab":
          if (!e.shiftKey) {
            e.preventDefault();
            minuteInputRef.current?.focus();
          }
          break;
        case "Enter":
          e.preventDefault();
          setIsOpen(false);
          break;
        case "Escape":
          e.preventDefault();
          setIsOpen(false);
          break;
      }
    },
    [disabled, timeState.hours, handleHoursChange]
  );

  const handleMinuteKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (disabled) return;

      switch (e.key) {
        case "ArrowUp":
          e.preventDefault();
          handleMinutesChange(timeState.minutes + 5);
          break;
        case "ArrowDown":
          e.preventDefault();
          handleMinutesChange(timeState.minutes - 5);
          break;
        case "Tab":
          if (e.shiftKey) {
            e.preventDefault();
            hourInputRef.current?.focus();
          }
          break;
        case "Enter":
          e.preventDefault();
          setIsOpen(false);
          break;
        case "Escape":
          e.preventDefault();
          setIsOpen(false);
          break;
      }
    },
    [disabled, timeState.minutes, handleMinutesChange]
  );

  const displayHours = formatDisplayHours(timeState.hours, is12Hour);
  const displayMinutes = formatDisplayMinutes(timeState.minutes);

  const displayValue = is12Hour
    ? `${displayHours}:${displayMinutes} ${timeState.isPM ? "PM" : "AM"}`
    : `${displayHours}:${displayMinutes}`;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full md:w-auto min-h-[44px] px-4 py-2
          bg-muted rounded-lg
          text-foreground font-medium
          border border-border
          focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 focus-visible:ring-offset-background
          transition-colors duration-200
          ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:border-brand-purple/50"}
        `}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={`Current time: ${displayValue}. Click to change time.`}
      >
        {displayValue}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Time picker"
          className="
            absolute z-50 mt-2 p-4
            bg-card border border-border rounded-lg shadow-lg
            min-w-[280px]
          "
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              <input
                ref={hourInputRef}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={displayHours}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!isNaN(val)) {
                    handleHoursChange(val);
                  }
                }}
                onKeyDown={handleHourKeyDown}
                className={`
                  w-16 h-12 text-center text-2xl font-bold
                  bg-muted rounded-lg border border-border
                  text-foreground
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple
                  min-h-[44px]
                `}
                aria-label="Hours"
                disabled={disabled}
              />
              <span className="text-2xl font-bold text-muted-foreground">:</span>
              <input
                ref={minuteInputRef}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={displayMinutes}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  if (!isNaN(val)) {
                    handleMinutesChange(val);
                  }
                }}
                onKeyDown={handleMinuteKeyDown}
                className={`
                  w-16 h-12 text-center text-2xl font-bold
                  bg-muted rounded-lg border border-border
                  text-foreground
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple
                  min-h-[44px]
                `}
                aria-label="Minutes"
                disabled={disabled}
              />
            </div>

            {is12Hour && (
              <div className="flex flex-col gap-1 ml-2">
                <button
                  type="button"
                  onClick={handleToggleAMPM}
                  disabled={disabled}
                  className={`
                    px-3 py-1 min-h-[22px]
                    text-sm font-medium rounded
                    transition-colors duration-200
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple
                    ${!timeState.isPM ? "bg-brand-purple text-white" : "bg-muted text-muted-foreground hover:text-foreground"}
                    ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
                  `}
                  aria-pressed={!timeState.isPM}
                >
                  AM
                </button>
                <button
                  type="button"
                  onClick={handleToggleAMPM}
                  disabled={disabled}
                  className={`
                    px-3 py-1 min-h-[22px]
                    text-sm font-medium rounded
                    transition-colors duration-200
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple
                    ${timeState.isPM ? "bg-brand-purple text-white" : "bg-muted text-muted-foreground hover:text-foreground"}
                    ${disabled ? "cursor-not-allowed" : "cursor-pointer"}
                  `}
                  aria-pressed={timeState.isPM}
                >
                  PM
                </button>
              </div>
            )}
          </div>

          <div className="mb-4">
            <button
              type="button"
              onClick={handleSetNow}
              disabled={disabled}
              className={`
                w-full min-h-[44px] px-4 py-2
                bg-muted rounded-lg
                text-foreground font-medium
                border border-border
                transition-colors duration-200
                focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 focus-visible:ring-offset-card
                ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:bg-brand-purple/20 hover:border-brand-purple/50"}
              `}
            >
              Now
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {COMMON_TIMES.map((preset) => (
              <button
                key={`${preset.hours}-${preset.minutes}`}
                type="button"
                onClick={() => handlePresetClick(preset)}
                disabled={disabled}
                className={`
                  min-h-[44px] px-3 py-2
                  bg-muted rounded-lg
                  text-sm font-medium text-foreground
                  border border-border
                  transition-colors duration-200
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 focus-visible:ring-offset-card
                  ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:bg-brand-purple/20 hover:border-brand-purple/50"}
                `}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="mt-4 text-center text-xs text-muted-foreground">
            Use arrow keys to adjust
          </div>
        </div>
      )}
    </div>
  );
}
