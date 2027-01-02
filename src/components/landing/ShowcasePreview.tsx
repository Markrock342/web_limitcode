"use client";

import Image from "next/image";
import Link from "next/link";
import { CLIENT_WORK, type Demo } from "@/lib/demos";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container, Phrases } from "@/components/ui";
import { ErpRing3D } from "@/components/landing/ErpRing3D";
import { Icon } from "@/components/Icon";
import { CASE_STUDY_SLUGS, caseStudyLabels, caseStudyPath } from "@/lib/case-studies";

const LIVE_ORDER = ["sirikanchana", "nursego", "horasard"];
const FEATURED_LIVE = LIVE_ORDER.map((slug) => CLIENT_WORK.find((item) => item.slug === slug)).filter(
  (item): item is Demo => Boolean(item),
);
export function ShowcasePreview() {
  const { t, locale } = useLocale();

  return (
    <section id="showcase" data-analytics-region="homepage_showcase" className="scroll-mt-20">
      <div className="overflow-hidden bg-navy pb-14 pt-16 sm:pb-20 sm:pt-24">
        <Container className="max-w-7xl!">
          <h2 className="text-balance font-display text-[clamp(1.9rem,1.2rem+2.6vw,3.25rem)] font-bold leading-[1.18] tracking-tight text-white"><Phrases text={t.showcase.title} /></h2>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-white/75">{t.showcase.body}</p>
        </Container>
        <div className="mt-10">
          <ErpRing3D />
        </div>
      </div>

      <Container className="max-w-7xl! py-16 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-display text-3xl font-bold tracking-tight text-ink">{t.showcase.liveTitle}</h3>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate-600">{t.showcase.liveBody}</p>
          </div>
          <Link href="/showcase" className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-brand-700 hover:text-brand-800">
            {t.showcase.seeAll}
            <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-12 grid gap-16 lg:gap-24">
          {FEATURED_LIVE.map((work, index) => (
            <WorkRow key={work.slug} work={work} flip={index % 2 === 1} openLabel={t.showcase.openLive} alt={t.showcase.previewAlt} readLabel={caseStudyLabels[locale].read} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/** One client project as a wide row: the real site on one side, what it does on the other. */
function WorkRow({ work, flip, openLabel, alt, readLabel }: { work: Demo; flip: boolean; openLabel: string; alt: string; readLabel: string }) {
  const hasStudy = CASE_STUDY_SLUGS.some((slug) => slug === work.slug);
  const track = {
    "data-track-event": "work_open",
    "data-track-source": "homepage_showcase",
    "data-track-item": work.slug,
    "data-track-kind": "live",
  };
  return (
    <article className="grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-14">
      <a
        href={work.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        {...track}
        className={`group block lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <span className="shot-frame relative block aspect-16/10">
          <Image src={work.preview!} alt={`${alt} ${work.name}`} fill sizes="(max-width:1024px) 100vw, 720px" className="object-cover object-top" />
        </span>
      </a>
      <div className="lg:col-span-5">
        <h4 className="font-display text-2xl font-bold text-ink sm:text-3xl">{work.name}</h4>
        <p className="mt-2 text-lg leading-relaxed text-slate-600">{work.tagline}</p>
        <ul className="mt-5 border-t border-line">
          {work.features.map((feature) => (
            <li key={feature} className="border-b border-line py-2.5 text-[15px] font-medium text-slate-700">
              {feature}
            </li>
          ))}
        </ul>
        {work.result ? <p className="mt-5 font-semibold leading-relaxed text-brand-700">{work.result}</p> : null}
        {work.quote ? (
          <figure className="mt-5">
            <blockquote className="leading-relaxed text-slate-700">“{work.quote.text}”</blockquote>
            <figcaption className="mt-2 text-sm text-slate-600">
              <span className="font-semibold text-ink">{work.quote.by}</span> · {work.quote.role}
            </figcaption>
          </figure>
        ) : null}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={work.liveUrl} target="_blank" rel="noopener noreferrer" {...track} className="group inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800">
            {openLabel}
            <Icon name="arrow" className="size-4 -rotate-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          {hasStudy ? (
            <Link href={caseStudyPath(work.slug)} className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-brand-300 underline-offset-4 hover:text-brand-700">
              {readLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
