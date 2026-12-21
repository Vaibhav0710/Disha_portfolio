import { site } from "@/content/site";
import { Bow, Daisy, Petal } from "./Decorations";

const BUTTON = "rounded-sm border px-8 py-4 font-bold tracking-[0.5px] transition-colors";

export function Hero() {
  const { title, roles, metrics } = site.hero;

  return (
    <section className="relative overflow-hidden bg-awning px-6 py-16 md:px-12 lg:py-[88px]">
      <Petal className="pointer-events-none absolute top-4 left-[15%] size-7 animate-petal text-pink" />
      <Petal className="pointer-events-none absolute top-8 right-[18%] size-6 animate-petal-slow text-petal" />
      <div className="relative mx-auto max-w-4xl">
        <div aria-hidden="true" className="h-4 lace-top" />
        <div className="relative flex flex-col items-center gap-6 border-x border-line bg-cream px-5 py-12 text-center md:p-16">
          <Bow className="absolute -top-6 -left-4 size-16 -rotate-12 md:-left-6 md:size-20" />
          <Daisy className="absolute -top-5 -right-4 size-16 animate-flower-spin md:-right-5 md:size-20" />
          <h1 className="heading-xl">
            {title[0]}
            <br />
            {title[1]}
          </h1>
          <div className="flex flex-col items-center gap-1">
            <p className="script-lg text-rose">By {site.name}</p>
            <p className="eyebrow">{roles}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a href="#contact" className={`${BUTTON} border-oxblood bg-oxblood text-cream hover:bg-oxblood-soft`}>
              Book a discovery call
            </a>
            <a href="#work" className={`${BUTTON} border-mauve bg-blush hover:bg-pink-deep`}>
              See my work
            </a>
          </div>
          <dl className="mt-2 grid w-full grid-cols-3 divide-x divide-line border-t border-line pt-6">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col-reverse justify-end gap-1 px-2">
                <dt className="text-xs leading-[18px] text-plum">{metric.label}</dt>
                <dd className="font-display text-[26px] leading-tight text-oxblood md:text-[34px]">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div aria-hidden="true" className="h-4 lace-bottom" />
      </div>
    </section>
  );
}
