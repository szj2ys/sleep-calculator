import { calculateBedTimes, calculateWakeUpTimes, TimeSlot, roundToNearest5, formatTimeWindow } from '../sleep-calculator';

function formatTime(date: Date): string {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

describe('calculateBedTimes', () => {
  it('returns bed times for 3,4,5,6 cycles given wake up time and default fall asleep latency', () => {
    const result = calculateBedTimes('07:00');

    // Should return 4 results (3, 4, 5, 6 cycles)
    expect(result).toHaveLength(4);

    // Extract just the formatted times for verification
    const times = result.map((slot: TimeSlot) => formatTime(slot.time));

    // 3 cycles (4.5h) + 14m latency = 4h44m before 07:00 = 02:16 -> rounds to 02:15
    // 4 cycles (6h) + 14m latency = 6h14m before 07:00 = 00:46 -> rounds to 00:45
    // 5 cycles (7.5h) + 14m latency = 7h44m before 07:00 = 23:16 -> rounds to 23:15
    // 6 cycles (9h) + 14m latency = 9h14m before 07:00 = 21:46 -> rounds to 21:45
    expect(times).toEqual(['02:15', '00:45', '23:15', '21:45']);

    // Verify cycle counts
    expect(result[0].cycles).toBe(3);
    expect(result[1].cycles).toBe(4);
    expect(result[2].cycles).toBe(5);
    expect(result[3].cycles).toBe(6);

    // Verify durations
    expect(result[0].duration).toBe('4h 30m');
    expect(result[1].duration).toBe('6h');
    expect(result[2].duration).toBe('7h 30m');
    expect(result[3].duration).toBe('9h');
  });

  it('handles midnight crossover correctly', () => {
    const result = calculateBedTimes('06:00');
    const times = result.map((slot: TimeSlot) => formatTime(slot.time));

    // 6 cycles at 06:00 should cross midnight
    expect(times).toEqual(['01:15', '23:45', '22:15', '20:45']);
  });
});

describe('calculateWakeUpTimes', () => {
  it('returns wake times for 3,4,5,6 cycles given bed time and default fall asleep latency', () => {
    const result = calculateWakeUpTimes('23:00');

    // Should return 4 results (3, 4, 5, 6 cycles)
    expect(result).toHaveLength(4);

    // Extract just the formatted times for verification
    const times = result.map((slot: TimeSlot) => formatTime(slot.time));

    // 23:00 + 14m latency + 3 cycles (4.5h) = 03:44 -> rounds to 03:45
    // 23:00 + 14m latency + 4 cycles (6h) = 05:14 -> rounds to 05:15
    // 23:00 + 14m latency + 5 cycles (7.5h) = 06:44 -> rounds to 06:45
    // 23:00 + 14m latency + 6 cycles (9h) = 08:14 -> rounds to 08:15
    expect(times).toEqual(['03:45', '05:15', '06:45', '08:15']);

    // Verify cycle counts
    expect(result[0].cycles).toBe(3);
    expect(result[1].cycles).toBe(4);
    expect(result[2].cycles).toBe(5);
    expect(result[3].cycles).toBe(6);

    // Verify durations
    expect(result[0].duration).toBe('4h 30m');
    expect(result[1].duration).toBe('6h');
    expect(result[2].duration).toBe('7h 30m');
    expect(result[3].duration).toBe('9h');
  });
});

describe('TimeSlot type', () => {
  it('has the correct structure', () => {
    const result = calculateBedTimes('07:00');
    const slot = result[0];

    expect(slot).toHaveProperty('time');
    expect(slot).toHaveProperty('cycles');
    expect(slot).toHaveProperty('duration');
    expect(slot.time instanceof Date).toBe(true);
    expect(typeof slot.cycles).toBe('number');
    expect(typeof slot.duration).toBe('string');
  });
});

describe('roundToNearest5', () => {
  it('rounds minutes to nearest 5', () => {
    const date1 = new Date();
    date1.setHours(10, 2, 0, 0);
    expect(roundToNearest5(date1).getMinutes()).toBe(0);

    const date2 = new Date();
    date2.setHours(10, 3, 0, 0);
    expect(roundToNearest5(date2).getMinutes()).toBe(5);

    const date3 = new Date();
    date3.setHours(10, 7, 0, 0);
    expect(roundToNearest5(date3).getMinutes()).toBe(5);

    const date4 = new Date();
    date4.setHours(10, 58, 0, 0);
    expect(roundToNearest5(date4).getMinutes()).toBe(0);
    expect(roundToNearest5(date4).getHours()).toBe(11);
  });
});

describe('formatTimeWindow', () => {
  it('returns time with ±10 minute window', () => {
    const date = new Date();
    date.setHours(7, 0, 0, 0);

    const window = formatTimeWindow(date);
    expect(window).toBe('07:00 (06:50 - 07:10)');
  });

  it('handles midnight crossover for window', () => {
    const date = new Date();
    date.setHours(0, 5, 0, 0);

    const window = formatTimeWindow(date);
    expect(window).toBe('00:05 (23:55 - 00:15)');
  });
});
