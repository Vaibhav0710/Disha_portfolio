import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import { availableFilters, filterCaseStudies } from "./work";

const studies = site.work.caseStudies.slice(0, 1).flatMap((study) => [
  { ...study, id: "a", category: "paid" as const },
  { ...study, id: "b", category: "social" as const },
]);

describe("availableFilters", () => {
  it("leaves out categories without a case study", () => {
    expect(availableFilters(studies).map((filter) => filter.value)).toEqual(["all", "paid", "social"]);
  });
});

describe("filterCaseStudies", () => {
  it("returns every study for the all filter", () => {
    expect(filterCaseStudies(studies, "all")).toHaveLength(2);
  });

  it("returns only studies in the chosen category", () => {
    expect(filterCaseStudies(studies, "social").map((study) => study.id)).toEqual(["b"]);
  });
});
