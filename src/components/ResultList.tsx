"use client";

import { TimeSlot } from "../../lib/sleep-calculator";
import { ResultCard } from "./ResultCard";

interface ResultListProps {
  results: TimeSlot[];
  formatTime: (d: Date) => string;
}

export function ResultList({ results, formatTime }: ResultListProps) {
  // Sort results by time
  const sortedResults = [...results].sort((a, b) => a.time.getTime() - b.time.getTime());

  return (
    <div
      role="list"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      {sortedResults.map((slot, index) => (
        <ResultCard
          key={slot.time.getTime()}
          slot={slot}
          isBest={index === 0}
          formatTime={formatTime}
          index={index}
        />
      ))}
    </div>
  );
}
