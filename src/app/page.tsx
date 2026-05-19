"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ModeToggle, Mode } from "@/components/ModeToggle";
import { TimeInput } from "@/components/TimeInput";
import { ErrorMessage } from "@/components/ErrorMessage";
import { ResultList } from "@/components/ResultList";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import {
  calculateWakeUpTimes,
  calculateBedTimes,
  TimeSlot,
} from "../../lib/sleep-calculator";
import { validateTime } from "@/lib/validation";

const DEBOUNCE_DELAY = 150;

function formatTime12h(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours === 0 ? 12 : hours;

  return `${hours}:${minutes} ${ampm}`;
}

function formatTime24h(date: Date): string {
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Home() {
  const [mode, setMode] = useState<Mode>("wakeUp");
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const [results, setResults] = useState<TimeSlot[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const calculateResults = useCallback(
    (time: Date | null) => {
      if (!time) {
        setResults([]);
        return;
      }

      const validation = validateTime(time);
      if (!validation.valid) {
        setError(validation.error);
        setResults([]);
        return;
      }

      setError(null);

      let calculatedResults: TimeSlot[];
      if (mode === "wakeUp") {
        calculatedResults = calculateBedTimes(time);
      } else {
        calculatedResults = calculateWakeUpTimes(time);
      }

      setResults(calculatedResults);
    },
    [mode]
  );

  const handleTimeChange = useCallback(
    (time: Date) => {
      setSelectedTime(time);
      setHasInteracted(true);

      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      debounceTimerRef.current = setTimeout(() => {
        calculateResults(time);
      }, DEBOUNCE_DELAY);
    },
    [calculateResults]
  );

  const handleModeChange = useCallback(
    (newMode: Mode) => {
      setMode(newMode);
      if (selectedTime) {
        calculateResults(selectedTime);
      }
    },
    [selectedTime, calculateResults]
  );

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (results.length > 0 && hasInteracted && resultsRef.current) {
      const timer = setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [results, hasInteracted]);

  const getModeLabel = () => {
    return mode === "wakeUp"
      ? "I want to wake up at..."
      : "I want to fall asleep at...";
  };

  const getResultsTitle = () => {
    return mode === "wakeUp"
      ? `If you wake up at ${formatTime12h(
          selectedTime!
        )}, you should fall asleep at:`
      : `If you fall asleep at ${formatTime12h(
          selectedTime!
        )}, you should wake up at:`;
  };

  const getEmptyStateTitle = () => {
    return mode === "wakeUp"
      ? "Find your perfect bedtime"
      : "Find your perfect wake time";
  };

  const getEmptyStateDescription = () => {
    return mode === "wakeUp"
      ? "Select when you want to wake up, and we'll calculate the optimal times to fall asleep based on 90-minute sleep cycles."
      : "Select when you plan to fall asleep, and we'll calculate the optimal times to wake up based on 90-minute sleep cycles.";
  };

  return (
    <>
      <Header />

      {/* Top Ad Slot - Desktop Only */}
      <div className="hidden md:block mt-4">
        <AdPlaceholder slot="header-leaderboard" size="leaderboard" />
      </div>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/5 via-transparent to-transparent pointer-events-none" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-purple/10 border border-brand-purple/20 mb-6">
                <MoonIcon className="w-4 h-4 text-brand-purple" />
                <span className="text-sm font-medium text-brand-purple">
                  Science-backed sleep cycles
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
                Find Your Perfect{" "}
                <span className="bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">
                  Bedtime
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                Calculate the optimal time to go to bed or wake up based on
                90-minute sleep cycles. Wake up refreshed and energized, not
                groggy.
              </p>
            </div>
          </div>
        </section>

        {/* Calculator Section */}
        <section className="pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              {/* Calculator Card */}
              <ErrorBoundary>
                <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-xl shadow-black/5">
                  {/* Mode Toggle */}
                  <div className="mb-6">
                    <ModeToggle mode={mode} onChange={handleModeChange} />
                  </div>

                  {/* Time Input Section */}
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <span className="text-muted-foreground font-medium">
                        {getModeLabel()}
                      </span>
                      <TimeInput
                        value={selectedTime}
                        onChange={handleTimeChange}
                      />
                    </div>

                    {/* Error Message */}
                    {error && (
                      <ErrorMessage message={error} onDismiss={() => setError(null)} />
                    )}
                  </div>
                </div>
              </ErrorBoundary>

              {/* Mid-page Ad Slot */}
              <div className="mt-8">
                <AdPlaceholder slot="calculator-mid" size="medium-rectangle" />
              </div>

              {/* Results Section */}
              <div ref={resultsRef} className="mt-8 scroll-mt-24">
                {results.length > 0 ? (
                  <div className="animate-fade-in">
                    <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                      <ClockIcon className="w-5 h-5 text-brand-purple" />
                      {getResultsTitle()}
                    </h2>
                    <ResultList results={results} formatTime={formatTime12h} />

                    {/* Sleep tip */}
                    <div className="mt-6 p-4 rounded-xl bg-brand-purple/5 border border-brand-purple/10">
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium text-brand-purple">
                          Tip:
                        </span>{" "}
                        It takes an average of 14 minutes to fall asleep. These
                        times include that buffer. Aim for 5-6 sleep cycles
                        (7.5-9 hours) for optimal rest.
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Empty State */
                  <div
                    className={`text-center py-12 ${
                      hasInteracted ? "opacity-50" : ""
                    }`}
                  >
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                      <ClockIcon className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {getEmptyStateTitle()}
                    </h3>
                    <p className="text-muted-foreground max-w-md mx-auto">
                      {getEmptyStateDescription()}
                    </p>
                  </div>
                )}
              </div>

              {/* Nap Calculator Link */}
              <div className="mt-8 text-center">
                <Link
                  href="/nap"
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-purple hover:text-brand-blue transition-colors"
                >
                  Looking for nap times?
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Ad Slot */}
      <div className="mb-8 px-4">
        <AdPlaceholder slot="footer-leaderboard" size="leaderboard" />
      </div>

      <Footer />
    </>
  );
}
