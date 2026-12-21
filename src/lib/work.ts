import type { CaseStudy, WorkCategory } from "@/content/types";

export type WorkFilter = "all" | WorkCategory;

export const WORK_FILTERS: { value: WorkFilter; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "paid", label: "Paid ads" },
  { value: "social", label: "Social & UGC" },
  { value: "seo", label: "SEO & growth" },
];

export function filterCaseStudies(studies: CaseStudy[], filter: WorkFilter): CaseStudy[] {
  return filter === "all" ? studies : studies.filter((study) => study.category === filter);
}
