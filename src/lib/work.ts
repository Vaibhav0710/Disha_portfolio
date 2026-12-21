import type { CaseStudy, WorkCategory } from "@/content/types";

export type WorkFilter = "all" | WorkCategory;

const WORK_FILTERS: { value: WorkFilter; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "paid", label: "Paid ads" },
  { value: "social", label: "Social & UGC" },
  { value: "seo", label: "SEO & growth" },
];

/** The "all" filter plus one for each category that has at least one case study. */
export function availableFilters(studies: CaseStudy[]) {
  return WORK_FILTERS.filter(({ value }) => value === "all" || studies.some((study) => study.category === value));
}

export function filterCaseStudies(studies: CaseStudy[], filter: WorkFilter): CaseStudy[] {
  return filter === "all" ? studies : studies.filter((study) => study.category === filter);
}
