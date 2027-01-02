import { Fragment } from "react";
import Link from "next/link";
import { LINE_ID, LINE_URL, MESSENGER_URL } from "@/lib/site";
import { Icon } from "./Icon";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-700">
      <span aria-hidden className="h-px w-7 bg-brand-500" />
      {children}
    </span>
  );
}

/** Pill label above section headings (shadcn/ui Badge pattern). */
export function Badge({
  children,
  className = "",
  tone = "brand",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "brand" | "dark";
}) {
  const toneClass =
    tone === "dark"
      ? "border-white/15 bg-white/10 text-white"
      : "border-brand-200/80 bg-white text-brand-700 shadow-card";
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}

/** Open content block: a hairline rule on top, no box, no fill, no shadow. */
export function Card({
  children,
  className = "",
  as = "div",
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article" | "li" | "section";
  interactive?: boolean;
  labelledBy?: string;
}) {
  const Tag = as;
  return (
    <Tag aria-labelledby={labelledBy} className={`relative border-t border-ink/15 pt-6 ${className}`}>
      {children}
    </Tag>
  );
}

/**
 * Thai has no spaces between words, so a browser may break a heading in the middle of a phrase.
 * Keeping each space-separated phrase together makes lines break where a reader would pause.
 */
export function Phrases({ text }: { text: string }) {
  if (!/[\u0E00-\u0E7F]/.test(text)) return text;
  return text.split(" ").map((phrase, i) => (
    <Fragment key={i}>
      {i ? " " : null}
      <span className="inline-block">{phrase}</span>
    </Fragment>
  ));
}

/** Standard section header: badge, title, body. */
export function SectionHeading({
  tag,
  title,
  body,
  id,
  align = "left",
  className = "",
}: {
  tag: React.ReactNode;
  title: React.ReactNode;
  body?: React.ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      <Badge>{tag}</Badge>
      <h2
        id={id}
        className="mt-4 text-balance font-display text-[clamp(1.75rem,1.2rem+2vw,2.6rem)] font-bold leading-tight tracking-tight text-ink"
      >
        {typeof title === "string" ? <Phrases text={title} /> : title}
      </h2>
      {body ? <p className="mt-4 text-pretty text-lg leading-relaxed text-slate-600">{body}</p> : null}
    </div>
  );
}

export function CropFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden className="pointer-events-none absolute -left-px -top-px z-2 size-2.5 border-l-[1.5px] border-t-[1.5px] border-brand-500" />
      <span aria-hidden className="pointer-events-none absolute -right-px -top-px z-2 size-2.5 border-r-[1.5px] border-t-[1.5px] border-brand-500" />
      <span aria-hidden className="pointer-events-none absolute -bottom-px -left-px z-2 size-2.5 border-b-[1.5px] border-l-[1.5px] border-brand-500" />
      <span aria-hidden className="pointer-events-none absolute -bottom-px -right-px z-2 size-2.5 border-b-[1.5px] border-r-[1.5px] border-brand-500" />
      {children}
    </div>
  );
}

export function LineButton({
  className = "",
  children = `ปรึกษาฟรีผ่าน LINE OA`,
  showId = false,
  iconOnly = false,
  trackingSource,
  size = "md",
}: {
  className?: string;
  children?: React.ReactNode;
  showId?: boolean;
  iconOnly?: boolean;
  trackingSource?: string;
  size?: "md" | "sm";
}) {
  const sizeClass = size === "sm" ? "px-4 py-2 text-sm" : "px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base";
  const label = typeof children === "string" ? children : "LINE OA";
  return (
    <a
      href={LINE_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-track-event="line_click"
      data-track-source={trackingSource}
      data-track-label={label}
      aria-label={iconOnly ? label : undefined}
      className={
        iconOnly
          ? `btn-sheen inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#06C755] text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.97] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#06C755]/30 ${className}`
          : `btn-sheen group inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-[#06C755] ${sizeClass} font-semibold text-pretty text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.97] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#06C755]/30 sm:gap-2.5 ${className}`
      }
    >
      <LineGlyph className="size-5 shrink-0" />
      {iconOnly ? null : <span className="min-w-0 text-center">{children}</span>}
      {showId && !iconOnly ? <span className="font-mono text-sm opacity-90">{LINE_ID}</span> : null}
      {iconOnly ? null : (
        <Icon
          name="arrow"
          className="hidden size-4 -translate-x-0.5 opacity-0 transition-all sm:block group-hover:translate-x-0 group-hover:opacity-100"
        />
      )}
    </a>
  );
}

export function MessengerGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`aspect-square shrink-0 ${className}`} aria-hidden="true">
      <path d="M12 2C6.36 2 2 6.13 2 11.7c0 2.91 1.19 5.44 3.14 7.17.16.14.26.35.27.57l.05 1.78a.8.8 0 0 0 1.12.71l1.98-.87a.8.8 0 0 1 .53-.04c.91.25 1.87.38 2.91.38 5.64 0 10-4.13 10-9.7S17.64 2 12 2Zm6 7.46-2.94 4.66a1.5 1.5 0 0 1-2.17.4l-2.34-1.75a.6.6 0 0 0-.72 0l-3.16 2.4c-.42.32-.97-.18-.69-.63l2.94-4.66a1.5 1.5 0 0 1 2.17-.4l2.34 1.75a.6.6 0 0 0 .72 0l3.16-2.4c.42-.32.97.18.69.63Z" />
    </svg>
  );
}

/** Messenger chat with the Limitcode Studio page — the channel the Facebook ads send people to. */
export function MessengerButton({
  className = "",
  children = "Messenger",
  iconOnly = false,
  trackingSource,
  size = "md",
  variant = "solid",
}: {
  className?: string;
  children?: React.ReactNode;
  iconOnly?: boolean;
  trackingSource?: string;
  size?: "md" | "sm";
  variant?: "solid" | "outline";
}) {
  const sizeClass = size === "sm" ? "px-4 py-2 text-sm" : "px-5 py-3 text-sm sm:px-6 sm:py-3.5 sm:text-base";
  const label = typeof children === "string" ? children : "Messenger";
  const tone =
    variant === "outline"
      ? "border border-[#0866FF]/30 bg-white text-[#0866FF] hover:border-[#0866FF]/60"
      : "bg-gradient-to-br from-[#0866FF] to-[#8B3DFF] text-white shadow-soft hover:shadow-lift";
  return (
    <a
      href={MESSENGER_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-track-event="messenger_click"
      data-track-source={trackingSource}
      data-track-label={label}
      aria-label={iconOnly ? label : undefined}
      className={
        iconOnly
          ? `inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0866FF] to-[#8B3DFF] text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.97] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0866FF]/30 ${className}`
          : `inline-flex max-w-full items-center justify-center gap-2 rounded-full ${tone} ${sizeClass} font-semibold transition-all hover:-translate-y-0.5 active:scale-[0.97] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#0866FF]/30 sm:gap-2.5 ${className}`
      }
    >
      <MessengerGlyph className={iconOnly ? "size-5" : "size-5 shrink-0"} />
      {iconOnly ? null : <span className="min-w-0 text-center">{children}</span>}
    </a>
  );
}

export function GhostButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold text-ink shadow-card transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-700 hover:shadow-card-hover active:scale-[0.97] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/20 sm:px-6 sm:py-3.5 sm:text-base ${className}`}
    >
      {children}
    </Link>
  );
}

export function LineGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`aspect-square shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63h2.386c.346 0 .627.285.627.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.63-.63.346 0 .628.285.628.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.282.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
    </svg>
  );
}

export function PhoneGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.2 3.8h3.1l1.3 3.2-1.9 1.2a12.4 12.4 0 0 0 6.1 6.1l1.2-1.9 3.2 1.3v3.1c0 .7-.5 1.4-1.2 1.5-7.2 1.2-13.4-5-12.2-12.2.1-.7.8-1.3 1.4-1.3Z"
      />
    </svg>
  );
}

export function EmailGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3.2" y="5.2" width="17.6" height="13.6" rx="1.6" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.2 7.2 7.8 6.2 7.8-6.2" />
    </svg>
  );
}

export function FacebookGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14.2 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6H17.5V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H8v3.2h2.8V22h3.4Z" />
    </svg>
  );
}
