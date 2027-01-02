import Image from "next/image";
import logo from "../../public/brand/lcs-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ring-1 ring-brand-400/40 ${className}`}
    >
      <Image
        src={logo}
        alt=""
        fill
        sizes="48px"
        className="object-cover"
        priority
      />
    </span>
  );
}

const NAME = [
  { word: "LIMIT", tone: "" },
  { word: "CODE", tone: "text-brand-600" },
  { word: "STUDIO", tone: "" },
];

/** The studio name. With `wave`, it rests and every few seconds a single wave passes through the letters. */
export function BrandWordmark({ className = "text-lg", wave = false }: { className?: string; wave?: boolean }) {
  const base = `whitespace-nowrap font-display font-bold tracking-tight text-ink ${className}`;
  if (!wave) {
    return (
      <span className={base}>
        LIMIT<span className="text-brand-600"> CODE</span> STUDIO
      </span>
    );
  }
  let n = 0;
  return (
    <span className={base}>
      <span className="sr-only">LIMIT CODE STUDIO</span>
      <span aria-hidden className="wave">
        {NAME.map(({ word, tone }) => (
          <span key={word} className={tone}>
            {[...word].map((letter) => (
              <span key={n} data-wave style={{ "--i": n++ } as React.CSSProperties}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </span>
  );
}
