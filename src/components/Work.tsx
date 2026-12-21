"use client";

import { useState } from "react";
import { site } from "@/content/site";
import type { CaseStudy } from "@/content/types";
import { availableFilters, filterCaseStudies, type WorkFilter } from "@/lib/work";
import { CaseStudyDialog } from "./CaseStudyDialog";
import { Icon } from "./Icons";
import { Notepad } from "./Notepad";
import { Photo } from "./Photo";

function CaseStudyCard({ study, onOpen }: { study: CaseStudy; onOpen: () => void }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-sm border border-line bg-cream">
      <Photo src={study.image} alt={study.imageAlt} placeholder="Project image" className="aspect-4/3 border-b border-line" />
      <div className="flex grow flex-col gap-2 p-6">
        <p className="script-md text-rose">{study.tag}</p>
        <h3 className="heading-md uppercase">{study.title}</h3>
        <p className="text-xs leading-[18px] uppercase">{study.summary}</p>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-line px-6 py-4">
        <p className="font-display text-xl">{study.period}</p>
        <button
          type="button"
          onClick={onOpen}
          aria-label={`See the work: ${study.title}`}
          className="flex shrink-0 items-center gap-1 py-2 text-xs font-bold uppercase text-rose hover:text-oxblood"
        >
          See the work <Icon name="arrow" />
        </button>
      </div>
    </article>
  );
}

export function Work() {
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [openStudy, setOpenStudy] = useState<CaseStudy | null>(null);
  const { intro, madeFor, caseStudies } = site.work;

  return (
    <section id="work" className="border-b border-line">
      <div className="section-shell">
        <div className="mb-8 grid items-start gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <h2 className="heading-lg">
              Social media
              <br />
              marketing
            </h2>
            <p className="max-w-prose uppercase">{intro}</p>
            <div role="group" aria-label="Filter work by type" className="flex flex-wrap gap-1 pt-2">
              {availableFilters(caseStudies).map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                  className="rounded-sm border border-line bg-cream px-4 py-1.5 text-xs font-bold transition-colors aria-pressed:border-oxblood aria-pressed:bg-oxblood aria-pressed:text-cream"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <Notepad items={madeFor} signature={site.firstName} />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {filterCaseStudies(caseStudies, filter).map((study) => (
            <CaseStudyCard key={study.id} study={study} onOpen={() => setOpenStudy(study)} />
          ))}
        </div>
      </div>
      {openStudy && <CaseStudyDialog study={openStudy} onClose={() => setOpenStudy(null)} />}
    </section>
  );
}
