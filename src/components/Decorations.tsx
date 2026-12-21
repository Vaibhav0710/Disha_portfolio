type DecorationProps = { className?: string };

const BOW_PATH =
  "M40 36C28 20 12 18 10 28C8 38 26 42 38 40C26 46 18 62 24 68C30 72 36 52 40 44C44 52 50 72 56 68C62 62 54 46 42 40C54 42 72 38 70 28C68 18 52 20 40 36Z";
const DAISY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const BLOSSOM_PETALS = [[60, 28], [90, 48], [80, 84], [40, 84], [30, 48]];

export function Bow({ className = "" }: DecorationProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 80" fill="currentColor" className={`text-mauve ${className}`}>
      <path d={BOW_PATH} />
      <circle cx="40" cy="39" r="6" className="text-oxblood" fill="currentColor" />
    </svg>
  );
}

export function Daisy({ className = "" }: DecorationProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" fill="currentColor" className={`text-petal ${className}`}>
      {DAISY_ANGLES.map((angle) => (
        <ellipse key={angle} cx="50" cy="20" rx="11" ry="19" transform={`rotate(${angle} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="10" className="text-gold" fill="currentColor" />
    </svg>
  );
}

export function Blossom({ className = "" }: DecorationProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" fill="currentColor" className={`text-petal ${className}`}>
      {BLOSSOM_PETALS.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="18" opacity="0.8" />
      ))}
      <circle cx="60" cy="58" r="12" className="text-gold" fill="currentColor" />
    </svg>
  );
}

export function Star({ className = "" }: DecorationProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={`text-gold ${className}`}>
      <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
    </svg>
  );
}

export function Petal({ className = "" }: DecorationProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C15.5 6 18 10.5 18 14.5C18 18.09 15.31 21 12 21C8.69 21 6 18.09 6 14.5C6 10.5 8.5 6 12 2Z" />
    </svg>
  );
}
