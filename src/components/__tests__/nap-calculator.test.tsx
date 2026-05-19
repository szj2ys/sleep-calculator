import {
  calculateNapWakeUpTimes,
  NapResult,
  roundToNearest5,
} from "@/lib/nap-calculator";

describe("nap-calculator", () => {
  describe("roundToNearest5", () => {
    test("rounds down to nearest 5 when remainder is less than 2.5", () => {
      const date = new Date(2024, 0, 1, 12, 2, 0);
      const rounded = roundToNearest5(date);
      expect(rounded.getMinutes()).toBe(0);
    });

    test("rounds up to nearest 5 when remainder is 2.5 or more", () => {
      const date = new Date(2024, 0, 1, 12, 3, 0);
      const rounded = roundToNearest5(date);
      expect(rounded.getMinutes()).toBe(5);
    });

    test("handles exact 5-minute marks correctly", () => {
      const date = new Date(2024, 0, 1, 12, 15, 0);
      const rounded = roundToNearest5(date);
      expect(rounded.getMinutes()).toBe(15);
    });
  });

  describe("calculateNapWakeUpTimes - nap now mode", () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date(2024, 0, 1, 14, 0, 0));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test("returns 3 results when napping now", () => {
      const results = calculateNapWakeUpTimes(true);
      expect(results).toHaveLength(3);
    });

    test("power nap shows 15-min wake-up as first suggestion", () => {
      const results = calculateNapWakeUpTimes(true);
      const powerNap15 = results.find(
        (r) => r.type === "Power Nap" && r.duration === "15 min"
      );
      expect(powerNap15).toBeDefined();

      // 14:00 + 15 minutes = 14:15
      expect(powerNap15!.time.getHours()).toBe(14);
      expect(powerNap15!.time.getMinutes()).toBe(15);
    });

    test("power nap shows 20-min wake-up as second suggestion", () => {
      const results = calculateNapWakeUpTimes(true);
      const powerNap20 = results.find(
        (r) => r.type === "Power Nap" && r.duration === "20 min"
      );
      expect(powerNap20).toBeDefined();

      // 14:00 + 20 minutes = 14:20
      expect(powerNap20!.time.getHours()).toBe(14);
      expect(powerNap20!.time.getMinutes()).toBe(20);
    });

    test("full cycle shows 90-min + 14-min latency wake-up", () => {
      const results = calculateNapWakeUpTimes(true);
      const fullCycle = results.find((r) => r.type === "Full Cycle");
      expect(fullCycle).toBeDefined();
      expect(fullCycle!.duration).toBe("90 min");

      // 14:00 + 90 + 14 = 104 minutes = 15:44, rounded to nearest 5 = 15:45
      expect(fullCycle!.time.getHours()).toBe(15);
      expect(fullCycle!.time.getMinutes()).toBe(45);
    });
  });

  describe("calculateNapWakeUpTimes - wake up by mode", () => {
    test("returns 3 results when given a target wake-up time", () => {
      const targetWakeUp = new Date(2024, 0, 1, 16, 0, 0);
      const results = calculateNapWakeUpTimes(false, targetWakeUp);
      expect(results).toHaveLength(3);
    });

    test("calculates correct start time for full cycle nap", () => {
      // Target: 16:00, Full cycle: 90 min + 14 min latency = 104 min before
      // 16:00 - 104 min = 14:16, rounded to nearest 5 = 14:15
      const targetWakeUp = new Date(2024, 0, 1, 16, 0, 0);
      const results = calculateNapWakeUpTimes(false, targetWakeUp);

      const fullCycle = results.find((r) => r.type === "Full Cycle");
      expect(fullCycle).toBeDefined();
      expect(fullCycle!.duration).toBe("90 min");
      expect(fullCycle!.time.getHours()).toBe(14);
      expect(fullCycle!.time.getMinutes()).toBe(15);
    });

    test("calculates correct start time for 20-min power nap", () => {
      // Target: 16:00, Power nap: 20 min + 14 min latency = 34 min before
      // 16:00 - 34 min = 15:26, rounded to nearest 5 = 15:25
      const targetWakeUp = new Date(2024, 0, 1, 16, 0, 0);
      const results = calculateNapWakeUpTimes(false, targetWakeUp);

      const powerNap20 = results.find(
        (r) => r.type === "Power Nap" && r.duration === "20 min"
      );
      expect(powerNap20).toBeDefined();
      expect(powerNap20!.time.getHours()).toBe(15);
      expect(powerNap20!.time.getMinutes()).toBe(25);
    });

    test("calculates correct start time for 15-min power nap", () => {
      // Target: 16:00, Power nap: 15 min + 14 min latency = 29 min before
      // 16:00 - 29 min = 15:31, rounded to nearest 5 = 15:30
      const targetWakeUp = new Date(2024, 0, 1, 16, 0, 0);
      const results = calculateNapWakeUpTimes(false, targetWakeUp);

      const powerNap15 = results.find(
        (r) => r.type === "Power Nap" && r.duration === "15 min"
      );
      expect(powerNap15).toBeDefined();
      expect(powerNap15!.time.getHours()).toBe(15);
      expect(powerNap15!.time.getMinutes()).toBe(30);
    });

    test("results are sorted by time in ascending order", () => {
      const targetWakeUp = new Date(2024, 0, 1, 16, 0, 0);
      const results = calculateNapWakeUpTimes(false, targetWakeUp);

      // Full cycle starts earliest, then 20-min power nap, then 15-min power nap
      expect(results[0].type).toBe("Full Cycle");
      expect(results[1].type).toBe("Power Nap");
      expect(results[2].type).toBe("Power Nap");

      // Verify ascending order
      for (let i = 1; i < results.length; i++) {
        expect(results[i].time.getTime()).toBeGreaterThan(
          results[i - 1].time.getTime()
        );
      }
    });

    test("returns empty array when napNow is false and no targetWakeUp provided", () => {
      const results = calculateNapWakeUpTimes(false);
      expect(results).toHaveLength(0);
    });
  });

  describe("NapResult structure", () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date(2024, 0, 1, 14, 0, 0));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    test("each result has required properties", () => {
      const results = calculateNapWakeUpTimes(true);

      results.forEach((result: NapResult) => {
        expect(result).toHaveProperty("time");
        expect(result).toHaveProperty("duration");
        expect(result).toHaveProperty("type");

        expect(result.time instanceof Date).toBe(true);
        expect(typeof result.duration).toBe("string");
        expect(typeof result.type).toBe("string");
        expect(["Power Nap", "Full Cycle"]).toContain(result.type);
      });
    });
  });
});
