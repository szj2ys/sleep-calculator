import { render, screen, waitFor, act } from "@testing-library/react";
import { validateTime, ValidationResult } from "../../lib/validation";
import { ErrorMessage } from "../ErrorMessage";

describe("validateTime", () => {
  test("null time returns error", () => {
    const result: ValidationResult = validateTime(null);

    expect(result.valid).toBe(false);
    expect(result.error).toBe("Please select a time");
  });

  test("invalid Date returns error", () => {
    const invalidDate = new Date("invalid");
    const result: ValidationResult = validateTime(invalidDate);

    expect(result.valid).toBe(false);
    expect(result.error).toBe("Invalid time format");
  });

  test("valid time returns no error", () => {
    const validTime = new Date();
    validTime.setHours(14, 30, 0, 0);
    const result: ValidationResult = validateTime(validTime);

    expect(result.valid).toBe(true);
    expect(result.error).toBeNull();
  });

  test("midnight crossing is handled gracefully", () => {
    const midnight = new Date();
    midnight.setHours(0, 0, 0, 0);
    const result: ValidationResult = validateTime(midnight);

    expect(result.valid).toBe(true);
    expect(result.error).toBeNull();
  });

  test("late night time (23:59) is valid", () => {
    const lateNight = new Date();
    lateNight.setHours(23, 59, 0, 0);
    const result: ValidationResult = validateTime(lateNight);

    expect(result.valid).toBe(true);
    expect(result.error).toBeNull();
  });

  test("edge case: time with hours=0 minutes=0 is valid", () => {
    const edgeTime = new Date();
    edgeTime.setHours(0, 0, 0, 0);
    const result: ValidationResult = validateTime(edgeTime);

    expect(result.valid).toBe(true);
    expect(result.error).toBeNull();
  });
});

describe("ErrorMessage", () => {
  const mockOnDismiss = jest.fn();

  beforeEach(() => {
    mockOnDismiss.mockClear();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("renders error message when provided", () => {
    render(<ErrorMessage message="Test error" onDismiss={mockOnDismiss} />);

    expect(screen.getByRole("alert")).toHaveTextContent("Test error");
  });

  test("does not render when message is null", () => {
    const { container } = render(
      <ErrorMessage message={null} onDismiss={mockOnDismiss} />
    );

    expect(container.firstChild).toBeNull();
  });

  test("has correct ARIA attributes", () => {
    render(<ErrorMessage message="Test error" onDismiss={mockOnDismiss} />);

    const alert = screen.getByRole("alert");
    expect(alert).toHaveAttribute("aria-live", "polite");
  });

  test("auto-dismiss after 5 seconds", async () => {
    render(<ErrorMessage message="Test error" onDismiss={mockOnDismiss} />);

    expect(screen.getByRole("alert")).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(5200);
    });

    await waitFor(() => {
      expect(mockOnDismiss).toHaveBeenCalled();
    });
  });

  test("error clears on new input (message prop change)", () => {
    const { rerender, container } = render(
      <ErrorMessage message="First error" onDismiss={mockOnDismiss} />
    );

    expect(screen.getByRole("alert")).toHaveTextContent("First error");

    rerender(<ErrorMessage message="Second error" onDismiss={mockOnDismiss} />);

    expect(screen.getByRole("alert")).toHaveTextContent("Second error");
  });

  test("error message disappears when message becomes null", () => {
    const { rerender, container } = render(
      <ErrorMessage message="Test error" onDismiss={mockOnDismiss} />
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();

    rerender(<ErrorMessage message={null} onDismiss={mockOnDismiss} />);

    expect(container.firstChild).toBeNull();
  });
});
