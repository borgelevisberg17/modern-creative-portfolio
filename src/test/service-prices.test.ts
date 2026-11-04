import { describe, it, expect } from "vitest";
import { projects, services, serviceDetails, serviceGuides, serviceProjects } from "@/lib/site-data";

describe("service prices in kwanza", () => {
  it("website starts at 180 000 Kz", () => {
    expect(services.find((s) => s.id === "web")?.price).toBe("180 000");
  });
  it("every service has a how-it-works detail", () => {
    for (const s of services) expect(serviceDetails[s.id]?.steps.length).toBeGreaterThan(0);
  });
  it("every service has a complete guide", () => {
    for (const s of services) {
      const g = serviceGuides[s.id];
      if (!g) throw new Error(`missing guide for ${s.id}`);
      expect(g.explanation.length).toBeGreaterThan(0);
      expect(g.example.situation.length).toBeGreaterThan(0);
      expect(g.example.solution.length).toBeGreaterThan(0);
      expect(g.example.handover.length).toBeGreaterThan(0);
      expect(g.preparation.length).toBeGreaterThan(0);
      expect(g.scope.length).toBeGreaterThan(0);
      expect(g.faqs.length).toBeGreaterThan(0);
    }
  });
  it("every service links to at least one real portfolio project", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const s of services) {
      const related = serviceProjects[s.id];
      if (!related?.length) throw new Error(`missing related projects for ${s.id}`);
      for (const slug of related) expect(slugs.has(slug), `${s.id} -> ${slug}`).toBe(true);
    }
  });
});
