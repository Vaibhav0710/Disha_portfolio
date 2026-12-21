import { site } from "@/content/site";
import { Blossom } from "./Decorations";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Toolkit" },
  { href: "#work", label: "Work" },
  ...(site.packages.items.length > 0 ? [{ href: "#packages", label: "Packages" }] : []),
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-pink">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 md:px-12">
        <a href="#top" className="flex items-center gap-4">
          <span className="hidden size-10 items-center justify-center rounded-full border border-oxblood bg-cream sm:flex">
            <Blossom className="size-8" />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-2xl leading-none tracking-wide uppercase">{site.name}</span>
            <span className="eyebrow mt-1 text-plum">{site.tagline}</span>
          </span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="font-bold tracking-[0.5px] transition-colors hover:text-rose">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="shrink-0 rounded-sm bg-oxblood px-4 py-2 font-bold tracking-[0.5px] text-cream transition-colors hover:bg-oxblood-soft md:px-6"
        >
          Let’s connect
        </a>
      </div>
    </header>
  );
}
