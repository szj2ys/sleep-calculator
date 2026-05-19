export interface TimeSlot {
  time: Date;
  cycles: number;
  duration: string;
}

const CYCLE_MINUTES = 90;
const FALL_ASLEEP_MINUTES = 14;
const MINUTES_PER_HOUR = 60;
const MILLISECONDS_PER_MINUTE = 60000;

/**
 * Rounds a date to the nearest 5-minute mark
 */
export function roundToNearest5(date: Date): Date {
  const minutes = date.getMinutes();
  const remainder = minutes % 5;
  const roundedMinutes = remainder >= 2.5 ? minutes + (5 - remainder) : minutes - remainder;

  const rounded = new Date(date);
  rounded.setMinutes(roundedMinutes, 0, 0);

  return rounded;
}

/**
 * Formats a date to HH:MM string in 24-hour format
 */
function formatTime24h(date: Date): string {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * Parses a time string (HH:MM) into a Date object (today)
 */
function parseTime(timeString: string): Date {
  const [hours, minutes] = timeString.split(':').map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}

/**
 * Formats duration in minutes to "Xh Ym" string
 */
function formatDuration(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  const minutes = totalMinutes % MINUTES_PER_HOUR;

  if (minutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${minutes}m`;
}

/**
 * Calculates wake-up times given a bedtime
 * Returns suggestions for 3, 4, 5, and 6 sleep cycles
 */
export function calculateWakeUpTimes(bedtime: string | Date): TimeSlot[] {
  const bedDate = typeof bedtime === 'string' ? parseTime(bedtime) : new Date(bedtime);

  // Add fall-asleep latency, then calculate wake times for each cycle
  const cycles = [3, 4, 5, 6];

  return cycles.map(cycleCount => {
    // Sleep starts after fall-asleep latency
    const sleepStart = new Date(bedDate.getTime() + FALL_ASLEEP_MINUTES * MILLISECONDS_PER_MINUTE);

    // Wake time is sleep start plus cycles
    const wakeTime = new Date(
      sleepStart.getTime() + cycleCount * CYCLE_MINUTES * MILLISECONDS_PER_MINUTE
    );

    const roundedWakeTime = roundToNearest5(wakeTime);
    const durationMinutes = cycleCount * CYCLE_MINUTES;

    return {
      time: roundedWakeTime,
      cycles: cycleCount,
      duration: formatDuration(durationMinutes),
    };
  });
}

/**
 * Calculates bedtimes given a wake-up time
 * Returns suggestions for 3, 4, 5, and 6 sleep cycles
 */
export function calculateBedTimes(wakeUpTime: string | Date): TimeSlot[] {
  const wakeDate = typeof wakeUpTime === 'string' ? parseTime(wakeUpTime) : new Date(wakeUpTime);

  // Calculate bedtimes for each cycle (subtract cycles + fall-asleep latency from wake time)
  const cycles = [3, 4, 5, 6];

  return cycles.map(cycleCount => {
    // Total time needed before wake time: cycles + fall-asleep latency
    const totalMinutesBeforeWake = cycleCount * CYCLE_MINUTES + FALL_ASLEEP_MINUTES;

    const bedTime = new Date(
      wakeDate.getTime() - totalMinutesBeforeWake * MILLISECONDS_PER_MINUTE
    );

    const roundedBedTime = roundToNearest5(bedTime);
    const durationMinutes = cycleCount * CYCLE_MINUTES;

    return {
      time: roundedBedTime,
      cycles: cycleCount,
      duration: formatDuration(durationMinutes),
    };
  });
}

/**
 * Formats a time with ±10 minute window
 * Returns a string like "07:00 (06:50 - 07:10)"
 */
export function formatTimeWindow(date: Date): string {
  const time = formatTime24h(date);

  const windowStart = new Date(date.getTime() - 10 * MILLISECONDS_PER_MINUTE);
  const windowEnd = new Date(date.getTime() + 10 * MILLISECONDS_PER_MINUTE);

  const startStr = formatTime24h(windowStart);
  const endStr = formatTime24h(windowEnd);

  return `${time} (${startStr} - ${endStr})`;
}

/**
 * Formats a time to 12-hour format with AM/PM
 */
export function formatTime12h(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12;
  hours = hours === 0 ? 12 : hours;

  return `${hours}:${minutes} ${ampm}`;
}

/**
 * Formats a time using locale settings (12h or 24h based on locale)
 */
export function formatTimeLocale(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
