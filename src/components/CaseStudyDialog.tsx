"use client";

import { useEffect, useRef } from "react";
import type { CaseStudy } from "@/content/types";
import { Icon } from "./Icons";

export function CaseStudyDialog({ study, onClose }: { study: CaseStudy; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // No close() on cleanup: it would fire onClose and dismiss the dialog when React re-runs the effect.
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-sm border-2 border-oxblood bg-cream text-oxblood backdrop:bg-oxblood/60"
    >
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <p className="eyebrow text-rose">{study.tag}</p>
            <h3 id="case-study-title" className="mt-1 font-display text-[32px] leading-9 uppercase">{study.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-oxblood bg-pink"
          >
            <Icon name="close" />
          </button>
        </div>
        <div>
          <h4 className="eyebrow text-rose">The challenge</h4>
          <p className="mt-1">{study.challenge}</p>
        </div>
        <div>
          <h4 className="eyebrow text-rose">The strategy</h4>
          <p className="mt-1">{study.strategy}</p>
        </div>
        <div className="flex flex-col justify-between gap-4 rounded-sm border border-line bg-blush-light p-4 sm:flex-row sm:items-center">
          <div>
            <h4 className="eyebrow">The outcome</h4>
            <p className="mt-1 text-xl font-bold">{study.outcome}</p>
          </div>
          <a href="#contact" onClick={onClose} className="shrink-0 rounded-sm bg-oxblood px-6 py-2 text-center font-bold text-cream">
            Discuss a project
          </a>
        </div>
      </div>
    </dialog>
  );
}
