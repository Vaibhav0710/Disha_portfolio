const TAPE = "absolute h-6 w-20 border border-line bg-petal/80";

export function Notepad({ items, signature }: { items: string[]; signature: string }) {
  return (
    <div className="flex justify-center px-3 py-3 lg:col-span-5 lg:justify-end">
      <div className="relative w-full max-w-sm rotate-2 border border-line bg-cream p-8 notepad-lines">
        <div aria-hidden="true" className={`${TAPE} -top-3 -right-4 rotate-45`} />
        <div aria-hidden="true" className={`${TAPE} -bottom-3 -left-4 -rotate-45`} />
        <h3 className="heading-md mb-4 uppercase">
          Currently
          <br />
          creating
          <br />
          content for
        </h3>
        <ul className="flex flex-col gap-2 uppercase">
          {items.map((item) => (
            <li key={item}>— {item}</li>
          ))}
        </ul>
        <p className="script-md mt-6 text-right text-rose">xx, {signature}</p>
      </div>
    </div>
  );
}
