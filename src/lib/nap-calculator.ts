export interface NapResult {
  time: Date;
  duration: string;
  type: string;
}

const POWER_NAP_MIN = 15;
const POWER_NAP_MAX = 20;
const FULL_CYCLE_MINUTES = 90;
const FALL_ASLEEP_MINUTES = 14;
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
 * Formats duration in minutes to "X min" string
 */
function formatDuration(minutes: number): string {
  return `${minutes} min`;
}

/**
 * Calculates nap wake-up times or start times based on mode
 * @param napNow - If true, calculates wake-up times from now. If false, calculates start times from target wake-up.
 * @param targetWakeUp - Optional target wake-up time (used when napNow is false)
 * @returns Array of nap suggestions (1-3 results)
 */
export function calculateNapWakeUpTimes(
  napNow: boolean,
  targetWakeUp?: Date
): NapResult[] {
  const now = new Date();
  const results: NapResult[] = [];

  if (napNow) {
    // Calculate wake-up times from now
    // Power nap suggestions: 15-20 min
    results.push({
      time: roundToNearest5(new Date(now.getTime() + POWER_NAP_MIN * MILLISECONDS_PER_MINUTE)),
      duration: formatDuration(POWER_NAP_MIN),
      type: "Power Nap",
    });

    results.push({
      time: roundToNearest5(new Date(now.getTime() + POWER_NAP_MAX * MILLISECONDS_PER_MINUTE)),
      duration: formatDuration(POWER_NAP_MAX),
      type: "Power Nap",
    });

    // Full cycle: 90 min + 14 min fall-asleep = 104 min total
    const fullCycleTotal = FULL_CYCLE_MINUTES + FALL_ASLEEP_MINUTES;
    results.push({
      time: roundToNearest5(new Date(now.getTime() + fullCycleTotal * MILLISECONDS_PER_MINUTE)),
      duration: formatDuration(FULL_CYCLE_MINUTES),
      type: "Full Cycle",
    });
  } else if (targetWakeUp) {
    // Calculate when to start napping to wake up by target time
    // Full cycle: subtract 90 min + 14 min fall-asleep = 104 min
    const fullCycleTotal = FULL_CYCLE_MINUTES + FALL_ASLEEP_MINUTES;

    results.push({
      time: roundToNearest5(new Date(targetWakeUp.getTime() - fullCycleTotal * MILLISECONDS_PER_MINUTE)),
      duration: formatDuration(FULL_CYCLE_MINUTES),
      type: "Full Cycle",
    });

    // Power nap: subtract 20 min + 14 min fall-asleep = 34 min
    const powerNapTotal = POWER_NAP_MAX + FALL_ASLEEP_MINUTES;
    results.push({
      time: roundToNearest5(new Date(targetWakeUp.getTime() - powerNapTotal * MILLISECONDS_PER_MINUTE)),
      duration: formatDuration(POWER_NAP_MAX),
      type: "Power Nap",
    });

    // Power nap: subtract 15 min + 14 min fall-asleep = 29 min
    const powerNapMinTotal = POWER_NAP_MIN + FALL_ASLEEP_MINUTES;
    results.push({
      time: roundToNearest5(new Date(targetWakeUp.getTime() - powerNapMinTotal * MILLISECONDS_PER_MINUTE)),
      duration: formatDuration(POWER_NAP_MIN),
      type: "Power Nap",
    });

    // Sort by time (earliest start time first)
    results.sort((a, b) => a.time.getTime() - b.time.getTime());
  }

  return results;
}
