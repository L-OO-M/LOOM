import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { PUBLIC_PROJECTS } from "@/lib/projects";

describe("public projects registry", () => {
  it("describes OVERLAY with checkable live and source links", () => {
    const overlay = PUBLIC_PROJECTS.find((project) => project.slug === "overlay");
    expect(overlay).toBeTruthy();
    expect(overlay.name).toBe("OVERLAY");
    expect(overlay.subtitle).toBe("Personal Web Experience Engine");
    expect(overlay.liveUrl).toBe("https://homepage-liard-xi.vercel.app/");
    expect(overlay.sourceUrl).toBe("https://github.com/L-OO-M/OVERLAY");
    expect(overlay.stack).toEqual(["React", "TypeScript", "WXT", "Chrome MV3"]);
  });

  it("keeps every project entry complete and honest", () => {
    const slugs = PUBLIC_PROJECTS.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const project of PUBLIC_PROJECTS) {
      expect(project.summary.length, project.slug).toBeGreaterThan(20);
      expect(project.liveUrl || project.sourceUrl, project.slug).toMatch(/^https:\/\//);
      if (project.image) {
        expect(project.image, project.slug).toMatch(/^\/projects\/[\w.-]+$/);
        expect(existsSync(path.join(process.cwd(), "public", project.image)), project.image).toBe(true);
        expect(project.imageAlt.length, project.slug).toBeGreaterThan(10);
      }
      // No licence, release or maturity claim the repository cannot prove.
      expect(project.description, project.slug).not.toMatch(/open[-\s]?source|MIT|Apache|GPL/i);
    }
  });
});
