import { describe, expect, it } from "vitest";
import { isChristmasSeason } from "@/lib/holiday-theme";

describe("isChristmasSeason", () => {
  it("is inactive outside December 1–30", () => {
    expect(isChristmasSeason(new Date(2026, 10, 30, 23, 59))).toBe(false); // Nov 30
    expect(isChristmasSeason(new Date(2026, 11, 31, 0, 0))).toBe(false); // Dec 31
    expect(isChristmasSeason(new Date(2027, 0, 1, 12, 0))).toBe(false); // Jan 1
    expect(isChristmasSeason(new Date(2026, 6, 15, 12, 0))).toBe(false); // Jul 15
  });

  it("is active from December 1 through December 30 inclusive every year", () => {
    expect(isChristmasSeason(new Date(2026, 11, 1, 0, 0))).toBe(true); // Dec 1
    expect(isChristmasSeason(new Date(2026, 11, 24, 13, 13))).toBe(true); // Dec 24
    expect(isChristmasSeason(new Date(2026, 11, 30, 23, 59))).toBe(true); // Dec 30
    expect(isChristmasSeason(new Date(2030, 11, 15, 9, 0))).toBe(true); // Future year
  });
});
