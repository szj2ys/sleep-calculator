"use client";

import { useEffect, useRef, useState } from "react";

interface AdPlaceholderProps {
  slot: string;
  size: "leaderboard" | "medium-rectangle" | "responsive";
  className?: string;
}

const sizeDimensions = {
  leaderboard: { width: 728, height: 90, minHeight: 90 },
  "medium-rectangle": { width: 300, height: 250, minHeight: 250 },
  responsive: { width: "100%", height: "auto", minHeight: 250 },
};

export function AdPlaceholder({
  slot,
  size,
  className = "",
}: AdPlaceholderProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "100px",
        threshold: 0.01,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && !isLoaded) {
      const timer = setTimeout(() => {
        setIsLoaded(true);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isVisible, isLoaded]);

  const dimensions = sizeDimensions[size];

  return (
    <div
      ref={containerRef}
      className={`ad-container mx-auto ${className}`}
      style={{
        minHeight: dimensions.minHeight,
        maxWidth: dimensions.width,
      }}
      data-ad-slot={slot}
    >
      {isLoaded ? (
        <div
          className="relative w-full h-full border border-border bg-card/50 rounded-lg overflow-hidden flex items-center justify-center"
          style={{
            minHeight: dimensions.minHeight,
          }}
        >
          {/* Ad placeholder content */}
          <div className="flex flex-col items-center justify-center p-4">
            <span className="text-xs uppercase tracking-wider text-muted-foreground/60 font-medium">
              Advertisement
            </span>
            <div
              className="mt-2 border-2 border-dashed border-border rounded flex items-center justify-center"
              style={{
                width: size === "leaderboard" ? 468 : 250,
                height: size === "leaderboard" ? 60 : 200,
              }}
            >
              <span className="text-sm text-muted-foreground/40">
                {dimensions.width === "100%"
                  ? "Ad Slot"
                  : `${dimensions.width}x${dimensions.height}`}
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Skeleton loader to prevent CLS */
        <div
          className="w-full bg-muted/30 rounded-lg animate-pulse"
          style={{
            minHeight: dimensions.minHeight,
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
