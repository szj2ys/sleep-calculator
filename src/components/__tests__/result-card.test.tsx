import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ResultCard } from "../ResultCard";
import { ResultList } from "../ResultList";
import { TimeSlot } from "../../../lib/sleep-calculator";

describe("ResultCard", () => {
  const mockFormatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const createMockSlot = (overrides: Partial<TimeSlot> = {}): TimeSlot => ({
    time: new Date(2024, 0, 1, 7, 30, 0),
    cycles: 5,
    duration: "7h 30m",
    ...overrides,
  });

  describe("rendering", () => {
    test("renders time display with correct formatting", () => {
      const slot = createMockSlot({ time: new Date(2024, 0, 1, 7, 30, 0) });

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      expect(screen.getByText(/7:30 AM|07:30 AM/)).toBeInTheDocument();
    });

    test("renders cycles and duration information", () => {
      const slot = createMockSlot({ cycles: 5, duration: "7h 30m" });

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      expect(screen.getByText("5 cycles · 7h 30m sleep")).toBeInTheDocument();
    });

    test("renders time window indicator", () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      expect(screen.getByText("±10 min")).toBeInTheDocument();
    });

    test("renders copy button with correct aria-label", () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      const copyButton = screen.getByRole("button", { name: /copy time to clipboard/i });
      expect(copyButton).toBeInTheDocument();
    });

    test("has correct ARIA role as listitem", () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      const card = screen.getByRole("listitem");
      expect(card).toBeInTheDocument();
    });
  });

  describe("best recommendation", () => {
    test("displays Best badge when isBest is true", () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} isBest={true} formatTime={mockFormatTime} />);

      expect(screen.getByText("Best")).toBeInTheDocument();
    });

    test("does not display Best badge when isBest is false", () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} isBest={false} formatTime={mockFormatTime} />);

      expect(screen.queryByText("Best")).not.toBeInTheDocument();
    });

    test("does not display Best badge when isBest is not provided", () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      expect(screen.queryByText("Best")).not.toBeInTheDocument();
    });

    test("best card has larger text size", () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} isBest={true} formatTime={mockFormatTime} />);

      const timeDisplay = screen.getByText(/7:30 AM|07:30 AM/);
      expect(timeDisplay).toHaveClass("text-2xl");
    });

    test("non-best card has standard text size", () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} isBest={false} formatTime={mockFormatTime} />);

      const timeDisplay = screen.getByText(/7:30 AM|07:30 AM/);
      expect(timeDisplay).toHaveClass("text-xl");
    });
  });

  describe("copy functionality", () => {
    let originalClipboard: typeof navigator.clipboard;

    beforeEach(() => {
      originalClipboard = navigator.clipboard;
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: jest.fn().mockResolvedValue(undefined),
        },
        writable: true,
        configurable: true,
      });
    });

    afterEach(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: originalClipboard,
        writable: true,
        configurable: true,
      });
    });

    test("copy button copies correct time string to clipboard", async () => {
      const customFormatTime = (date: Date): string => {
        const hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${minutes} ${ampm}`;
      };
      const slot = createMockSlot({ time: new Date(2024, 0, 1, 7, 30, 0) });

      render(<ResultCard slot={slot} formatTime={customFormatTime} />);

      const copyButton = screen.getByRole("button", { name: /copy time to clipboard/i });
      fireEvent.click(copyButton);

      await waitFor(() => {
        expect(navigator.clipboard.writeText).toHaveBeenCalledWith("7:30 AM");
      });
    });

    test("copy button shows checkmark after copying", async () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      const copyButton = screen.getByRole("button", { name: /copy time to clipboard/i });
      fireEvent.click(copyButton);

      await waitFor(() => {
        const checkmarkButton = screen.getByRole("button", { name: /copied to clipboard/i });
        expect(checkmarkButton).toBeInTheDocument();
      });
    });

    test("copy button reverts to copy icon after 2 seconds", async () => {
      jest.useFakeTimers();
      const slot = createMockSlot();

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      const copyButton = screen.getByRole("button", { name: /copy time to clipboard/i });
      fireEvent.click(copyButton);

      // Wait for copied state
      await waitFor(() => {
        expect(screen.getByRole("button", { name: /copied to clipboard/i })).toBeInTheDocument();
      });

      // Advance timers by 2 seconds
      jest.advanceTimersByTime(2000);

      // Should revert to copy button
      await waitFor(() => {
        expect(screen.getByRole("button", { name: /copy time to clipboard/i })).toBeInTheDocument();
      });

      jest.useRealTimers();
    });

    test("copied button has green styling", async () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      const copyButton = screen.getByRole("button", { name: /copy time to clipboard/i });
      fireEvent.click(copyButton);

      await waitFor(() => {
        const copiedButton = screen.getByRole("button", { name: /copied to clipboard/i });
        expect(copiedButton).toHaveClass("text-green-500");
      });
    });
  });

  describe("fade-in animation", () => {
    test("card has animation class", () => {
      const slot = createMockSlot();

      render(<ResultCard slot={slot} formatTime={mockFormatTime} />);

      const card = screen.getByRole("listitem");
      expect(card).toHaveClass("animate-fade-in");
    });
  });
});

describe("ResultList", () => {
  const mockFormatTime = (date: Date): string => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const createMockResults = (): TimeSlot[] => [
    { time: new Date(2024, 0, 1, 9, 30, 0), cycles: 6, duration: "9h" },
    { time: new Date(2024, 0, 1, 8, 0, 0), cycles: 5, duration: "7h 30m" },
    { time: new Date(2024, 0, 1, 6, 30, 0), cycles: 4, duration: "6h" },
    { time: new Date(2024, 0, 1, 5, 0, 0), cycles: 3, duration: "4h 30m" },
    { time: new Date(2024, 0, 1, 11, 0, 0), cycles: 7, duration: "10h 30m" },
    { time: new Date(2024, 0, 1, 4, 30, 0), cycles: 2, duration: "3h" },
  ];

  describe("rendering", () => {
    test("renders 6 cards with correct data", () => {
      const results = createMockResults();

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      const cards = screen.getAllByRole("listitem");
      expect(cards).toHaveLength(6);
    });

    test("first card has Best badge (sorted by earliest time)", () => {
      const results = createMockResults();

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      const cards = screen.getAllByRole("listitem");
      const firstCard = cards[0];

      // The earliest time should be 4:30 AM
      expect(firstCard).toHaveTextContent("4:30 AM");
      expect(firstCard).toHaveTextContent("Best");
    });

    test("results are sorted by time in ascending order", () => {
      const results = createMockResults();

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      const cards = screen.getAllByRole("listitem");
      // Get the time element from each card - times are inside a div with font-bold class
      const times = cards.map(card => {
        const timeDiv = card.querySelector(".font-bold");
        return timeDiv?.textContent?.trim();
      });

      // Should be sorted: 4:30 AM, 5:00 AM, 6:30 AM, 8:00 AM, 9:30 AM, 11:00 AM (with leading zeros from toLocaleTimeString)
      expect(times).toEqual(["04:30 AM", "05:00 AM", "06:30 AM", "08:00 AM", "09:30 AM", "11:00 AM"]);
    });

    test("container has correct ARIA role", () => {
      const results = createMockResults();

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      const list = screen.getByRole("list");
      expect(list).toBeInTheDocument();
    });

    test("only first card has Best badge", () => {
      const results = createMockResults();

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      const bestBadges = screen.getAllByText("Best");
      expect(bestBadges).toHaveLength(1);
    });
  });

  describe("responsive grid", () => {
    test("container has grid classes", () => {
      const results = createMockResults();

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      const list = screen.getByRole("list");
      expect(list).toHaveClass("grid");
      expect(list).toHaveClass("grid-cols-1");
      expect(list).toHaveClass("sm:grid-cols-2");
      expect(list).toHaveClass("lg:grid-cols-3");
    });
  });

  describe("cycles and duration display", () => {
    test("each card displays correct cycle count", () => {
      const results = [
        { time: new Date(2024, 0, 1, 6, 0, 0), cycles: 4, duration: "6h" },
        { time: new Date(2024, 0, 1, 7, 30, 0), cycles: 5, duration: "7h 30m" },
      ];

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      const cards = screen.getAllByRole("listitem");
      expect(cards[0]).toHaveTextContent("4 cycles");
      expect(cards[1]).toHaveTextContent("5 cycles");
    });

    test("each card displays correct duration", () => {
      const results = [
        { time: new Date(2024, 0, 1, 6, 0, 0), cycles: 4, duration: "6h" },
        { time: new Date(2024, 0, 1, 7, 30, 0), cycles: 5, duration: "7h 30m" },
      ];

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      const cards = screen.getAllByRole("listitem");
      expect(cards[0]).toHaveTextContent("6h sleep");
      expect(cards[1]).toHaveTextContent("7h 30m sleep");
    });
  });

  describe("time format display", () => {
    test("all cards display formatted time", () => {
      const results = [
        { time: new Date(2024, 0, 1, 6, 0, 0), cycles: 4, duration: "6h" },
        { time: new Date(2024, 0, 1, 7, 30, 0), cycles: 5, duration: "7h 30m" },
      ];

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      expect(screen.getByText(/6:00 AM|06:00 AM/)).toBeInTheDocument();
      expect(screen.getByText(/7:30 AM|07:30 AM/)).toBeInTheDocument();
    });
  });

  describe("copy button functionality", () => {
    let originalClipboard: typeof navigator.clipboard;

    beforeEach(() => {
      originalClipboard = navigator.clipboard;
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: jest.fn().mockResolvedValue(undefined),
        },
        writable: true,
        configurable: true,
      });
    });

    afterEach(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: originalClipboard,
        writable: true,
        configurable: true,
      });
    });

    test("all cards have copy buttons", () => {
      const results = createMockResults();

      render(<ResultList results={results} formatTime={mockFormatTime} />);

      const copyButtons = screen.getAllByRole("button", { name: /copy time to clipboard/i });
      expect(copyButtons).toHaveLength(6);
    });

    test("clicking copy button on specific card copies correct time", async () => {
      const customFormatTime = (date: Date): string => {
        const hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${minutes} ${ampm}`;
      };
      const results = [
        { time: new Date(2024, 0, 1, 6, 0, 0), cycles: 4, duration: "6h" },
        { time: new Date(2024, 0, 1, 7, 30, 0), cycles: 5, duration: "7h 30m" },
      ];

      render(<ResultList results={results} formatTime={customFormatTime} />);

      const copyButtons = screen.getAllByRole("button", { name: /copy time to clipboard/i });
      fireEvent.click(copyButtons[1]); // Click the second card's copy button

      await waitFor(() => {
        expect(navigator.clipboard.writeText).toHaveBeenCalledWith("7:30 AM");
      });
    });
  });
});
