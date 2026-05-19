export interface ValidationResult {
  valid: boolean;
  error: string | null;
}

export function validateTime(time: Date | null): ValidationResult {
  if (time === null) {
    return {
      valid: false,
      error: "Please select a time",
    };
  }

  if (!(time instanceof Date) || isNaN(time.getTime())) {
    return {
      valid: false,
      error: "Invalid time format",
    };
  }

  const hours = time.getHours();
  const minutes = time.getMinutes();

  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return {
      valid: false,
      error: "Time must be between 00:00 and 23:59",
    };
  }

  return {
    valid: true,
    error: null,
  };
}
