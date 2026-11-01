import { describe, expect, it } from "vitest";
import { projects, projectStories } from "@/lib/site-data";

describe("Verified project screenshots", () => {
  const sources = [
    ["kwanzafiscal", "https://kwanzafiscal.com"],
    ["sigav-casi-camacupa", "https://casicamacupa.vercel.app"],
    ["aequitas", "https://aequitas.cachiluvia.com"],
    ["fernanda-dezincourt", "https://nandadezincourt.netlify.app"],
    ["kutala", "https://kutala.netlify.app"],
    ["ipcbook", "https://ipcbook-landing-page.vercel.app"],
  ];
  it.each(sources)("keeps a real screenshot from %s", (slug, url) => {
    const project = projects.find(p => p.slug === slug);
    expect(project?.imageSourceUrl).toBe(url);
    expect(project?.img).toMatch(/^\/__l5e\/assets-v1\/.+\/verified-.+\.jpg$/);
  });
  it("does not present an unverified Vendora image as a real screenshot", () => {
    const project = projects.find(p => p.slug === "vendora");
    expect(project).toBeDefined();
    expect(project?.img).toBeUndefined();
    expect(project?.imageSourceUrl).toBeUndefined();
  });
  it.each([
    ["kwanzafiscal", "https://kwanzafiscal.com"],
    ["ipcbook", "https://ipcbook-landing-page.vercel.app"],
    ["kutala", "https://kutala.netlify.app"],
    ["fernanda-dezincourt", "https://nandadezincourt.netlify.app"],
  ])("retains the verified source of supplementary %s captures", (slug, url) => {
    const images = projectStories[slug]?.chapters.flatMap(chapter => chapter.image ? [chapter.image] : []) ?? [];
    expect(images).toHaveLength(2);
    for (const image of images) {
      expect(image.sourceUrl).toBe(url);
      expect(image.src).toMatch(/^\/__l5e\/assets-v1\/.+\/case-.+\.jpg$/);
    }
  });
  it("does not invent screenshots for products without public detail screens", () => {
    for (const slug of ["vendora", "aequitas", "sigav-casi-camacupa"]) {
      expect(projectStories[slug]?.chapters.filter(chapter => chapter.image)).toEqual([]);
    }
  });
});