import { describe, it, expect } from "vitest";
import { services, serviceDetails } from "@/lib/site-data";

describe("service prices in kwanza", () => {
  it("website starts at 180 000 Kz", () => {
    expect(services.find((s) => s.id === "web")?.price).toBe("180 000");
  });
  it("every service has a how-it-works detail", () => {
    for (const s of services) expect(serviceDetails[s.id]?.steps.length).toBeGreaterThan(0);
  });
});
