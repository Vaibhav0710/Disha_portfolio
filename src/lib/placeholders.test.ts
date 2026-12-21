import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { findPlaceholders } from "./placeholders";

describe("findPlaceholders", () => {
  it("returns the path of each nested placeholder", () => {
    const content = { name: "Disha", hero: { metrics: [{ value: "[00]" }, { value: "12" }] } };

    expect(findPlaceholders(content)).toEqual(["hero.metrics.0.value"]);
  });

  it("returns nothing when all content is real", () => {
    expect(findPlaceholders({ name: "Disha", portrait: null, published: true })).toEqual([]);
  });
});

describe("site content", () => {
  it("has no placeholders left once it is marked as published", () => {
    const remaining = site.published ? findPlaceholders(site) : [];

    expect(remaining).toEqual([]);
  });

  it("gives every case study and package a unique id", () => {
    const ids = [...site.work.caseStudies, ...site.packages.items].map((item) => item.id);

    expect(new Set(ids).size).toBe(ids.length);
  });
});
