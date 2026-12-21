import Image from "next/image";

type PhotoProps = { src: string | null; alt: string; placeholder: string; className?: string };

/** Shows the photo, or a labelled blank frame while there is no file yet. The parent sets the aspect ratio. */
export function Photo({ src, alt, placeholder, className = "" }: PhotoProps) {
  return (
    <div className={`relative overflow-hidden bg-pink-deep ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      ) : (
        <span className="eyebrow absolute inset-3 flex items-center justify-center border border-dashed border-mauve p-2 text-center text-plum">
          {placeholder}
        </span>
      )}
    </div>
  );
}
