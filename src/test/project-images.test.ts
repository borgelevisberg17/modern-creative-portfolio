import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { projects, projectStories } from "@/lib/site-data";

function expectLocalImage(src: string | undefined) {
  expect(src).toMatch(/^\/project-images\/[a-z0-9-]+\.(?:jpg|jpeg|png|webp)$/i);
  if (!src) return;

  const assetPath = resolve(process.cwd(), "public", src.slice(1));
  expect(existsSync(assetPath), `Missing public asset: ${src}`).toBe(true);
  expect(statSync(assetPath).size).toBeGreaterThan(1024);
}

describe("Portfolio project images", () => {
  it("serves every project-card image from a local, versioned public file", () => {
    for (const project of projects) {
      expectLocalImage(project.img);
      expect(project.imageAlt?.trim()).toBeTruthy();

      if (project.imageSourceUrl) {
        expect(new URL(project.imageSourceUrl).protocol).toBe("https:");
      }
    }
  });

  it("keeps Vendora's existing local capture without inventing an external source", () => {
    const vendora = projects.find((project) => project.slug === "vendora");
    expect(vendora).toBeDefined();
    expectLocalImage(vendora?.img);
    expect(vendora?.imageSourceUrl).toBeUndefined();
  });

  it("serves supplementary case-study images locally and cites their official HTTPS pages", () => {
    for (const [slug, story] of Object.entries(projectStories)) {
      const project = projects.find((item) => item.slug === slug);
      for (const chapter of story.chapters) {
        if (!chapter.image) continue;

        expectLocalImage(chapter.image.src);
        expect(new URL(chapter.image.sourceUrl).protocol).toBe("https:");
        const sourceHost = new URL(chapter.image.sourceUrl).host.replace(/^www\./, "");
        const projectHost = new URL(
          project?.imageSourceUrl ?? chapter.image.sourceUrl,
        ).host.replace(/^www\./, "");
        expect(sourceHost).toBe(projectHost);
      }
    }
  });

  it("contains no Manus-internal asset URLs in portfolio images", () => {
    const imageUrls = [
      ...projects.map((project) => project.img ?? ""),
      ...Object.values(projectStories).flatMap((story) =>
        story.chapters.map((chapter) => chapter.image?.src ?? ""),
      ),
    ];

    expect(imageUrls.join("\n")).not.toContain("/__l5e/assets-v1/");
  });
});
