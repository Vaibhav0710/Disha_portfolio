"use client";

import { site } from "@/content/site";
import type { ServicePackage } from "@/content/types";
import { useSelectedTopic } from "./EnquiryProvider";

function PackageCard({ item, onSelect }: { item: ServicePackage; onSelect: () => void }) {
  const frame = item.featured ? "border-2 border-oxblood" : "border border-line";
  const button = item.featured
    ? "bg-oxblood text-cream hover:bg-oxblood-soft"
    : "bg-blush hover:bg-oxblood hover:text-cream";

  return (
    <article className={`flex flex-col gap-4 rounded-sm bg-cream p-8 ${frame}`}>
      <header className="border-b border-line pb-4">
        <p className="eyebrow text-rose">{item.label}</p>
        <h3 className="heading-md mt-1 uppercase">{item.name}</h3>
        <p className="flex items-baseline gap-1 pt-1">
          <span className="font-display text-[34px] leading-[38px]">{item.price}</span>
          <span className="text-xs text-plum">{item.period}</span>
        </p>
      </header>
      <p className="grow text-xs leading-[18px] uppercase">{item.description}</p>
      <a
        href="#contact"
        onClick={onSelect}
        aria-label={`${item.cta}: ${item.name}`}
        className={`rounded-sm border border-oxblood px-6 py-4 text-center font-bold tracking-[0.5px] transition-colors ${button}`}
      >
        {item.cta}
      </a>
    </article>
  );
}

export function Packages() {
  const { setTopic } = useSelectedTopic();
  const { intro, items } = site.packages;
  if (items.length === 0) return null;

  return (
    <section id="packages" className="section-shell">
      <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="script-md text-rose">work with me</p>
          <h2 className="heading-lg">Service packages</h2>
        </div>
        <p className="max-w-md uppercase">{intro}</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {items.map((item) => (
          <PackageCard key={item.id} item={item} onSelect={() => setTopic(item.name)} />
        ))}
      </div>
    </section>
  );
}
