"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TimeInput } from "@/components/TimeInput";
import { NapResult, calculateNapWakeUpTimes } from "@/lib/nap-calculator";

function formatTime12h(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12;
  hours = hours === 0 ? 12 : hours;

  return `${hours}:${minutes} ${ampm}`;
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function ArrowLeftIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z"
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

function ZapIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M14.615 1.595a.75.75 0 01.359.852L12.982 9.75h7.268a.75.75 0 01.548 1.262l-10.5 11.25a.75.75 0 01-1.272-.71l1.992-7.302H3.75a.75.75 0 01-.548-1.262l10.5-11.25a.75.75 0 01.913-.143z"
        clipRule="evenodd"
      />
    </svg>
  );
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

export default function NapCalculator() {
  const [mode, setMode] = useState<"now" | "by">("now");
  const [results, setResults] = useState<NapResult[]>([]);
  const [selectedTime, setSelectedTime] = useState<Date | null>(null);
  const [hasCalculated, setHasCalculated] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);

  const handleNapNow = useCallback(() => {
    setMode("now");
    const calculatedResults = calculateNapWakeUpTimes(true);
    setResults(calculatedResults);
    setHasCalculated(true);
  }, []);

  const handleTimeChange = useCallback(
    (time: Date) => {
      setSelectedTime(time);
      setMode("by");
      const calculatedResults = calculateNapWakeUpTimes(false, time);
      setResults(calculatedResults);
      setHasCalculated(true);
    },
    []
  );

  useEffect(() => {
    if (results.length > 0 && hasCalculated && resultsRef.current) {
      const timer = setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [results, hasCalculated]);

  const getResultsTitle = () => {
    return mode === "now"
      ? "If you nap now, wake up at:"
      : `To wake up by ${selectedTime ? formatTime12h(selectedTime) : ""}, start napping at:`;
  };

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section - Asymmetric Layout */}
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              {/* Eyebrow Badge */}
              <div className="eyebrow-badge mb-6">
                <SunIcon className="w-4 h-4 text-[#3b82f6]" />
                <span>Nap Timing Calculator</span>
              </div>

              {/* Title */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-none text-foreground mb-6">
                Perfect
                <br />
                Nap Timing.
              </h1>

              {/* Description */}
              <p className="text-lg sm:text-xl text-[#94a3b8] leading-relaxed max-w-[65ch]">
                Calculate the ideal nap duration to wake up refreshed. Choose a
                quick power nap or a full sleep cycle.
              </p>
            </div>
          </div>
        </section>

        {/* Calculator Section */}
        <section className="pb-16 sm:pb-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              {/* Calculator Card - Double Bezel Design */}
              <div className="card-bezel">
                <div className="card-bezel-inner">
                  {/* Nap Mode Selection */}
                  <div className="space-y-6">
                    {/* Nap Now Button */}
                    <div>
                      <button
                        type="button"
                        onClick={handleNapNow}
                        className={`
                          w-full flex items-center justify-center gap-3
                          px-6 py-4 rounded-xl
                          font-medium text-lg
                          btn-interactive
                          focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12121a]
                          ${
                            mode === "now"
                              ? "bg-[#3b82f6] text-white shadow-lg shadow-[#3b82f6]/25"
                              : "bg-[#1e1e2e] text-foreground hover:bg-[#252532] border border-white/[0.06]"
                          }
                        `}
                      >
                        <ZapIcon className="w-5 h-5" />
                        I want to nap now
                      </button>
                    </div>

                    {/* Divider */}
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-white/[0.06]" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-[#12121a] text-[#94a3b8]">or</span>
                      </div>
                    </div>

                    {/* Wake Up By Input */}
                    <div>
                      <label className="block text-sm font-medium text-[#94a3b8] mb-3">
                        I need to wake up by...
                      </label>
                      <TimeInput
                        value={selectedTime}
                        onChange={handleTimeChange}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Results Section */}
              <div ref={resultsRef} className="mt-8 scroll-mt-24">
                {results.length > 0 ? (
                  <div className="animate-fade-in">
                    <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                      <ClockIcon className="w-5 h-5 text-[#3b82f6]" />
                      {getResultsTitle()}
                    </h2>

                    {/* Nap Results - Double Bezel Design */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {results.map((result, index) => (
                        <div
                          key={`${result.type}-${result.duration}`}
                          role="listitem"
                          className="result-card"
                          style={{
                            animationDelay: `${index * 100}ms`,
                          }}
                        >
                          {/* Outer shell */}
                          <div
                            className={`
                              relative
                              rounded-2xl p-1
                              ring-1 ring-white/[0.06]
                              shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]
                              ${
                                index === 0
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
                                ${index === 0 ? "shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" : ""}
                              `}
                            >
                              {/* Best badge */}
                              {index === 0 && (
                                <div className="absolute -top-3 left-5 px-2.5 py-0.5 bg-[#3b82f6] text-white text-xs font-semibold rounded-full shadow-sm">
                                  Best
                                </div>
                              )}

                              {/* Type badge */}
                              <div className="mb-2">
                                <span
                                  className={`
                                    inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium
                                    ${
                                      result.type === "Power Nap"
                                        ? "bg-amber-500/10 text-amber-500"
                                        : "bg-[#3b82f6]/10 text-[#3b82f6]"
                                    }
                                  `}
                                >
                                  {result.type === "Power Nap" ? (
                                    <ZapIcon className="w-3 h-3" />
                                  ) : (
                                    <MoonIcon className="w-3 h-3" />
                                  )}
                                  {result.type}
                                </span>
                              </div>

                              {/* Time display */}
                              <div
                                className={`
                                  font-bold tracking-tight text-foreground
                                  ${index === 0 ? "text-2xl" : "text-xl"}
                                `}
                              >
                                {formatTime12h(result.time)}
                              </div>

                              {/* Duration */}
                              <div className="text-sm text-[#94a3b8] mt-1">
                                {result.duration}
                              </div>

                              {/* Time window */}
                              <div className="text-xs text-[#94a3b8]/70 mt-0.5">
                                ±10 min
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Nap tip - Double bezel design */}
                    <div className="card-bezel mt-6">
                      <div className="card-bezel-inner">
                        <p className="text-sm text-[#94a3b8] leading-relaxed">
                          <span className="font-medium text-[#3b82f6]">Tip:</span>{" "}
                          {mode === "now" ? (
                            <>
                              Power naps (15-20 min) boost alertness without
                              grogginess. A full cycle (90 min) includes deep sleep
                              but may leave you groggy if interrupted.
                            </>
                          ) : (
                            <>
                              These times include the 14-minute average time it
                              takes to fall asleep. Set your alarm accordingly!
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Empty State */
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#12121a] flex items-center justify-center">
                      <SunIcon className="w-8 h-8 text-[#94a3b8]" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Plan your perfect nap
                    </h3>
                    <p className="text-[#94a3b8] max-w-md mx-auto leading-relaxed">
                      Choose to nap now or select when you need to wake up. We
                      will calculate the optimal nap times based on sleep
                      science.
                    </p>
                  </div>
                )}
              </div>

              {/* Back to Main Calculator Link */}
              <div className="mt-8 text-center">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#3b82f6] hover:text-[#60a5fa] transition-colors duration-300"
                >
                  <ArrowLeftIcon className="w-4 h-4" />
                  Back to sleep calculator
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
