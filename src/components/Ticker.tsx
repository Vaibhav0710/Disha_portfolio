import { site } from "@/content/site";

export function Ticker() {
  return (
    <div className="bg-oxblood px-6 py-2 text-cream">
      <ul className="eyebrow mx-auto flex max-w-7xl flex-wrap justify-center gap-x-8 gap-y-2 md:justify-between">
        {site.ticker.map((item) => (
          <li key={item}>
            {item} <span aria-hidden="true">✶</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
