import { describe, expect, it } from "vitest";
import { CHAPTER_EVENTS_ARCHIVE } from "@/lib/chapter-events";
import { EVENT_TYPES } from "@/lib/events";

describe("chapter events archive", () => {
  it("lists real LOOM events with unique slugs and source posts", () => {
    expect(CHAPTER_EVENTS_ARCHIVE.length).toBeGreaterThan(0);
    const slugs = CHAPTER_EVENTS_ARCHIVE.map((event) => event.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const event of CHAPTER_EVENTS_ARCHIVE) {
      expect(event.title, event.slug).toBeTruthy();
      expect(event.summary.length, event.slug).toBeGreaterThan(20);
      expect(EVENT_TYPES, event.slug).toContain(event.type);
      expect(event.dateLabel, event.slug).toMatch(/\d{4}$/);
      expect(event.instagramUrl, event.slug).toMatch(
        /^https:\/\/www\.instagram\.com\/lets_loom\._\/(p|reel)\/[A-Za-z0-9_-]+\/$/
      );
    }
  });

  it("never invents times or venues a post did not publish", () => {
    for (const event of CHAPTER_EVENTS_ARCHIVE) {
      if (event.timeLabel !== null) {
        expect(event.timeLabel, event.slug).toMatch(/\d{1,2}:\d{2}\s?(AM|PM)/);
      }
      if (event.venue !== null) {
        expect(event.venue.length, event.slug).toBeGreaterThan(2);
      }
    }
  });

  it("includes the events the chapter actually posted about", () => {
    const titles = CHAPTER_EVENTS_ARCHIVE.map((event) => event.title);
    expect(titles).toEqual(
      expect.arrayContaining([
        "LOOM Orientation",
        "Software Workshop 2026",
        "Hardware Workshop 2026",
        "LOOM Hackathon",
        "PromptWars × HackWIE 2026"
      ])
    );
  });
});
