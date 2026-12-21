import { site } from "@/content/site";
import { Blossom, Bow, Star } from "./Decorations";
import { Photo } from "./Photo";

export function About() {
  const { intro, notes, portrait, portraitAlt } = site.about;

  return (
    <section id="about" className="relative border-b border-line">
      <div className="section-shell relative grid items-center gap-8 lg:grid-cols-3">
        <Star className="absolute top-10 right-12 hidden size-10 animate-star-twinkle md:block" />
        <div className="flex flex-col gap-6">
          <h2 className="heading-xl">
            About
            <br />
            me
          </h2>
          {intro.map((paragraph) => (
            <p key={paragraph} className="uppercase">{paragraph}</p>
          ))}
        </div>
        <div className="flex justify-center py-4">
          <div className="relative w-full max-w-[270px]">
            <Blossom className="absolute -right-12 -bottom-8 size-28 animate-flower-bloom" />
            <div className="relative -rotate-2 rounded-lg bg-oxblood p-3 pt-6">
              <Photo src={portrait} alt={portraitAlt} placeholder="Portrait photo" className="aspect-3/4 rounded-md" />
              <Bow className="absolute -top-5 -left-5 size-14 -rotate-12" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8">
          {notes.map((note) => (
            <div key={note.title} className="flex flex-col gap-1">
              <h3 className="script-lg text-rose">{note.title}</h3>
              <p className="uppercase">{note.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
