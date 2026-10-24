import { describe, it, expect } from "vitest";
import { estimate } from "@/lib/pricing";

describe("estimate", () => {
  it("landing page for a micro business costs 650", () => {
    expect(estimate("landing", "micro", [])).toBe(650);
  });
  it("SME multiplier and add-ons apply", () => {
    // (8500 + 2500) * 1.25 = 13750
    expect(estimate("system", "pme", ["ia"])).toBe(13750);
  });
  it("support months add 290 each", () => {
    expect(estimate("web", "micro", [], 3)).toBe(2650) // 2670 rounded to nearest 50;
  });
});
