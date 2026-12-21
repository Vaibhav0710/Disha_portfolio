import { site } from "@/content/site";
import type { TextBlock } from "@/content/types";
import { Star } from "./Decorations";

const FOLDER_COLOURS = ["bg-rose", "bg-oxblood", "bg-leaf", "bg-mauve"];

function TagList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="eyebrow text-plum">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-sm border border-line bg-cream px-3 py-1.5 text-xs">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TitledList({ items }: { items: TextBlock[] }) {
  return (
    <ul className="flex flex-col gap-4 border-l-2 border-oxblood pl-4">
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="heading-md">{item.title}</h3>
          <p className="text-xs leading-[18px] text-plum uppercase">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Skills() {
  const { tools, disciplines, highlights, courses, languages } = site.skills;

  return (
    <section id="skills" className="section-shell">
      <h2 className="heading-lg mb-8">Skills &amp; toolkit</h2>
      <div className="grid items-start gap-8 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <p className="eyebrow text-plum">The toolkit</p>
          <ul className="grid grid-cols-2 gap-4">
            {tools.map((tool, index) => {
              const colour = FOLDER_COLOURS[index % FOLDER_COLOURS.length];
              return (
                <li key={tool.name} className="pt-2 text-center">
                  <div className={`h-3 w-12 rounded-t-sm ${colour}`} />
                  <div className={`heading-md rounded-md rounded-tl-none px-3 py-6 text-white ${colour}`}>{tool.name}</div>
                  <p className="eyebrow mt-1">{tool.caption}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <p className="eyebrow text-plum">Core disciplines</p>
          <TitledList items={disciplines} />
        </div>
        <div className="relative flex flex-col gap-4 rounded-sm border border-line bg-cream p-8">
          <Star className="absolute -top-5 -right-4 size-11 animate-star-twinkle" />
          <p className="eyebrow text-rose">Highlights</p>
          <TitledList items={highlights} />
        </div>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TagList title="Courses" items={courses} />
        </div>
        <TagList title="Languages" items={languages} />
      </div>
    </section>
  );
}
