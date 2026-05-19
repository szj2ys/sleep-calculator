import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { TimeInput } from "../TimeInput";

describe("TimeInput", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  describe("rendering", () => {
    test("renders with default time when value is null", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      expect(button).toBeInTheDocument();
    });

    test("renders with provided time value", () => {
      const testDate = new Date();
      testDate.setHours(14, 30, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      expect(button).toHaveTextContent("2:30 PM");
    });

    test("button has correct accessibility attributes", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      expect(button).toHaveAttribute("aria-haspopup", "dialog");
      expect(button).toHaveAttribute("aria-expanded", "false");
      expect(button).toHaveAttribute("aria-label", expect.stringContaining("Current time:"));
    });
  });

  describe("time picker dialog", () => {
    test("opens dialog when button is clicked", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();
    });

    test("dialog has aria-label", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const dialog = screen.getByRole("dialog");
      expect(dialog).toHaveAttribute("aria-label", "Time picker");
    });

    test("displays hour and minute inputs in dialog", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const hourInput = screen.getByLabelText("Hours");
      const minuteInput = screen.getByLabelText("Minutes");

      expect(hourInput).toBeInTheDocument();
      expect(minuteInput).toBeInTheDocument();
    });

    test("displays AM/PM toggle in 12h mode", () => {
      render(<TimeInput value={null} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const amButton = screen.getByText("AM");
      const pmButton = screen.getByText("PM");

      expect(amButton).toBeInTheDocument();
      expect(pmButton).toBeInTheDocument();
    });

    test("does not display AM/PM toggle in 24h mode", () => {
      render(<TimeInput value={null} onChange={mockOnChange} locale="en-GB" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const amButton = screen.queryByText("AM");
      const pmButton = screen.queryByText("PM");

      expect(amButton).not.toBeInTheDocument();
      expect(pmButton).not.toBeInTheDocument();
    });

    test("displays Now button", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const nowButton = screen.getByRole("button", { name: "Now" });
      expect(nowButton).toBeInTheDocument();
    });

    test("displays common time presets", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      expect(screen.getByRole("button", { name: "10 PM" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "11 PM" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "12 AM" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "6 AM" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "7 AM" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "8 AM" })).toBeInTheDocument();
    });
  });

  describe("Now button", () => {
    test("Now button sets current time rounded to 5 minutes", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const nowButton = screen.getByRole("button", { name: "Now" });
      fireEvent.click(nowButton);

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      const calledWith = mockOnChange.mock.calls[0][0] as Date;

      // Verify minutes are rounded to 5-minute intervals
      expect(calledWith.getMinutes() % 5).toBe(0);
    });
  });

  describe("arrow key increment/decrement", () => {
    test("ArrowUp increments hours", () => {
      const testDate = new Date();
      testDate.setHours(10, 0, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const hourInput = screen.getByLabelText("Hours");
      fireEvent.keyDown(hourInput, { key: "ArrowUp" });

      expect(mockOnChange).toHaveBeenCalled();
      const calledWith = mockOnChange.mock.calls[0][0] as Date;
      expect(calledWith.getHours()).toBe(11);
    });

    test("ArrowDown decrements hours", () => {
      const testDate = new Date();
      testDate.setHours(10, 0, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const hourInput = screen.getByLabelText("Hours");
      fireEvent.keyDown(hourInput, { key: "ArrowDown" });

      expect(mockOnChange).toHaveBeenCalled();
      const calledWith = mockOnChange.mock.calls[0][0] as Date;
      expect(calledWith.getHours()).toBe(9);
    });

    test("ArrowUp increments minutes by 5", () => {
      const testDate = new Date();
      testDate.setHours(10, 0, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const minuteInput = screen.getByLabelText("Minutes");
      fireEvent.keyDown(minuteInput, { key: "ArrowUp" });

      expect(mockOnChange).toHaveBeenCalled();
      const calledWith = mockOnChange.mock.calls[0][0] as Date;
      expect(calledWith.getMinutes()).toBe(5);
    });

    test("ArrowDown decrements minutes by 5", () => {
      const testDate = new Date();
      testDate.setHours(10, 10, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const minuteInput = screen.getByLabelText("Minutes");
      fireEvent.keyDown(minuteInput, { key: "ArrowDown" });

      expect(mockOnChange).toHaveBeenCalled();
      const calledWith = mockOnChange.mock.calls[0][0] as Date;
      expect(calledWith.getMinutes()).toBe(5);
    });
  });

  describe("AM/PM toggle", () => {
    test("AM/PM toggle changes time period", () => {
      const testDate = new Date();
      testDate.setHours(10, 0, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const pmButton = screen.getByText("PM");
      fireEvent.click(pmButton);

      expect(mockOnChange).toHaveBeenCalled();
      const calledWith = mockOnChange.mock.calls[0][0] as Date;
      expect(calledWith.getHours()).toBe(22);
    });

    test("AM toggle changes PM to AM", () => {
      const testDate = new Date();
      testDate.setHours(22, 0, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const amButton = screen.getByText("AM");
      fireEvent.click(amButton);

      expect(mockOnChange).toHaveBeenCalled();
      const calledWith = mockOnChange.mock.calls[0][0] as Date;
      expect(calledWith.getHours()).toBe(10);
    });

    test("AM button has correct aria-pressed state", () => {
      const testDate = new Date();
      testDate.setHours(10, 0, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const amButton = screen.getByText("AM");
      const pmButton = screen.getByText("PM");

      expect(amButton).toHaveAttribute("aria-pressed", "true");
      expect(pmButton).toHaveAttribute("aria-pressed", "false");
    });

    test("PM button has correct aria-pressed state", () => {
      const testDate = new Date();
      testDate.setHours(22, 0, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const amButton = screen.getByText("AM");
      const pmButton = screen.getByText("PM");

      expect(amButton).toHaveAttribute("aria-pressed", "false");
      expect(pmButton).toHaveAttribute("aria-pressed", "true");
    });
  });

  describe("onChange fires with correct Date", () => {
    test("onChange receives correct Date object", () => {
      const testDate = new Date();
      testDate.setHours(10, 0, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-US" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const pmButton = screen.getByText("PM");
      fireEvent.click(pmButton);

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      const calledWith = mockOnChange.mock.calls[0][0] as Date;
      expect(calledWith instanceof Date).toBe(true);
      expect(calledWith.getHours()).toBe(22);
      expect(calledWith.getMinutes()).toBe(0);
    });

    test("common time preset sets correct time", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const presetButton = screen.getByRole("button", { name: "10 PM" });
      fireEvent.click(presetButton);

      expect(mockOnChange).toHaveBeenCalledTimes(1);
      const calledWith = mockOnChange.mock.calls[0][0] as Date;
      expect(calledWith.getHours()).toBe(22);
      expect(calledWith.getMinutes()).toBe(0);
    });
  });

  describe("keyboard navigation", () => {
    test("Tab from hours moves to minutes", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const hourInput = screen.getByLabelText("Hours");
      const minuteInput = screen.getByLabelText("Minutes");

      hourInput.focus();
      fireEvent.keyDown(hourInput, { key: "Tab", shiftKey: false });

      expect(document.activeElement).toBe(minuteInput);
    });

    test("Shift+Tab from minutes moves to hours", () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const hourInput = screen.getByLabelText("Hours");
      const minuteInput = screen.getByLabelText("Minutes");

      minuteInput.focus();
      fireEvent.keyDown(minuteInput, { key: "Tab", shiftKey: true });

      expect(document.activeElement).toBe(hourInput);
    });

    test("Enter key closes dialog", async () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const hourInput = screen.getByLabelText("Hours");
      fireEvent.keyDown(hourInput, { key: "Enter" });

      await waitFor(() => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });

    test("Escape key closes dialog", async () => {
      render(<TimeInput value={null} onChange={mockOnChange} />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const hourInput = screen.getByLabelText("Hours");
      fireEvent.keyDown(hourInput, { key: "Escape" });

      await waitFor(() => {
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      });
    });
  });

  describe("disabled state", () => {
    test("disabled state applies opacity to main button", () => {
      render(<TimeInput value={null} onChange={mockOnChange} disabled />);

      const button = screen.getByRole("button");
      expect(button).toHaveClass("opacity-50");
      expect(button).toHaveClass("cursor-not-allowed");
    });

    test("disabled state prevents button click", () => {
      render(<TimeInput value={null} onChange={mockOnChange} disabled />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    test("disabled state prevents opening dialog", () => {
      render(<TimeInput value={null} onChange={mockOnChange} disabled />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      // Dialog should not open when disabled
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  describe("24h mode", () => {
    test("displays hours in 24h format", () => {
      const testDate = new Date();
      testDate.setHours(14, 30, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-GB" />);

      const button = screen.getByRole("button");
      expect(button).toHaveTextContent("14:30");
      expect(button).not.toHaveTextContent("PM");
    });

    test("hour input accepts 00-23 in 24h mode", () => {
      const testDate = new Date();
      testDate.setHours(23, 0, 0, 0);

      render(<TimeInput value={testDate} onChange={mockOnChange} locale="en-GB" />);

      const button = screen.getByRole("button");
      fireEvent.click(button);

      const hourInput = screen.getByLabelText("Hours") as HTMLInputElement;
      expect(hourInput.value).toBe("23");
    });
  });
});
