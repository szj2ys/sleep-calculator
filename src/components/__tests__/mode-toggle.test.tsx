import { render, screen, fireEvent } from "@testing-library/react";
import { ModeToggle, Mode } from "../ModeToggle";

describe("ModeToggle", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  describe("rendering", () => {
    test("renders both options", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const wakeUpTab = screen.getByRole("tab", { name: /i want to wake up at/i });
      const fallAsleepTab = screen.getByRole("tab", { name: /i want to fall asleep at/i });

      expect(wakeUpTab).toBeInTheDocument();
      expect(fallAsleepTab).toBeInTheDocument();
    });

    test("has tablist role", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const tablist = screen.getByRole("tablist");
      expect(tablist).toBeInTheDocument();
    });

    test("tablist has aria-label", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveAttribute("aria-label", "Select calculation mode");
    });
  });

  describe("active mode visual state", () => {
    test("wakeUp mode has correct aria-selected", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const wakeUpTab = screen.getByRole("tab", { name: /i want to wake up at/i });
      const fallAsleepTab = screen.getByRole("tab", { name: /i want to fall asleep at/i });

      expect(wakeUpTab).toHaveAttribute("aria-selected", "true");
      expect(fallAsleepTab).toHaveAttribute("aria-selected", "false");
    });

    test("fallAsleep mode has correct aria-selected", () => {
      render(<ModeToggle mode="fallAsleep" onChange={mockOnChange} />);

      const wakeUpTab = screen.getByRole("tab", { name: /i want to wake up at/i });
      const fallAsleepTab = screen.getByRole("tab", { name: /i want to fall asleep at/i });

      expect(wakeUpTab).toHaveAttribute("aria-selected", "false");
      expect(fallAsleepTab).toHaveAttribute("aria-selected", "true");
    });
  });

  describe("clicking", () => {
    test("clicking inactive mode fires onChange", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const fallAsleepTab = screen.getByRole("tab", { name: /i want to fall asleep at/i });
      fireEvent.click(fallAsleepTab);

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith("fallAsleep");
    });

    test("clicking active mode still fires onChange", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const wakeUpTab = screen.getByRole("tab", { name: /i want to wake up at/i });
      fireEvent.click(wakeUpTab);

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith("wakeUp");
    });
  });

  describe("keyboard navigation", () => {
    test("ArrowRight moves to next mode from wakeUp", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const tablist = screen.getByRole("tablist");
      fireEvent.keyDown(tablist, { key: "ArrowRight" });

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith("fallAsleep");
    });

    test("ArrowRight wraps from fallAsleep to wakeUp", () => {
      render(<ModeToggle mode="fallAsleep" onChange={mockOnChange} />);

      const tablist = screen.getByRole("tablist");
      fireEvent.keyDown(tablist, { key: "ArrowRight" });

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith("wakeUp");
    });

    test("ArrowLeft moves to previous mode from fallAsleep", () => {
      render(<ModeToggle mode="fallAsleep" onChange={mockOnChange} />);

      const tablist = screen.getByRole("tablist");
      fireEvent.keyDown(tablist, { key: "ArrowLeft" });

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith("wakeUp");
    });

    test("ArrowLeft wraps from wakeUp to fallAsleep", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const tablist = screen.getByRole("tablist");
      fireEvent.keyDown(tablist, { key: "ArrowLeft" });

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      expect(mockOnChange).toHaveBeenCalledWith("fallAsleep");
    });

    test("other keys do not trigger onChange", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const tablist = screen.getByRole("tablist");
      fireEvent.keyDown(tablist, { key: "Enter" });
      fireEvent.keyDown(tablist, { key: "Tab" });
      fireEvent.keyDown(tablist, { key: "A" });

      expect(mockOnChange).not.toHaveBeenCalled();
    });
  });

  describe("disabled state", () => {
    test("disabled state prevents click interaction", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} disabled />);

      const fallAsleepTab = screen.getByRole("tab", { name: /i want to fall asleep at/i });
      fireEvent.click(fallAsleepTab);

      expect(mockOnChange).not.toHaveBeenCalled();
    });

    test("disabled state prevents keyboard navigation", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} disabled />);

      const tablist = screen.getByRole("tablist");
      fireEvent.keyDown(tablist, { key: "ArrowRight" });

      expect(mockOnChange).not.toHaveBeenCalled();
    });

    test("disabled state sets tabIndex to -1", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} disabled />);

      const tabs = screen.getAllByRole("tab");
      tabs.forEach((tab) => {
        expect(tab).toHaveAttribute("tabIndex", "-1");
      });
    });

    test("disabled state applies opacity class to container", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} disabled />);

      const tablist = screen.getByRole("tablist");
      expect(tablist).toHaveClass("opacity-50");
    });

    test("enabled state has tabIndex 0", () => {
      render(<ModeToggle mode="wakeUp" onChange={mockOnChange} />);

      const tabs = screen.getAllByRole("tab");
      tabs.forEach((tab) => {
        expect(tab).toHaveAttribute("tabIndex", "0");
      });
    });
  });
});
