"use client";

import Image from "next/image";
import Link from "next/link";
import { CLIENT_WORK, DEMOS, SYSTEM_DEMOS, type Demo } from "@/lib/demos";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container, LineButton, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";
import { ErpRing3D } from "@/components/landing/ErpRing3D";
import { CASE_STUDY_SLUGS, caseStudyLabels, caseStudyPath } from "@/lib/case-studies";

const LIVE_ORDER = ["sirikanchana", "nursego", "horasard"];
const FEATURED_LIVE = LIVE_ORDER.map((slug) => CLIENT_WORK.find((item) => item.slug === slug)).filter(
  (item): item is Demo => Boolean(item),
);
const FEATURED_DEMOS = ["erp-ai", "restaurant-pos-erp", "court-booking"]
  .map((slug) => SYSTEM_DEMOS.find((item) => item.slug === slug))
  .filter((item): item is Demo => Boolean(item));

export function ShowcasePreview() {
  const { t } = useLocale();
  const featuredCount = FEATURED_LIVE.length + FEATURED_DEMOS.length;

  return (
    <section id="showcase" data-analytics-region="homepage_showcase" className="relative isolate scroll-mt-20 overflow-hidden py-16 sm:py-20">
      <div aria-hidden className="hero-backdrop absolute inset-x-0 top-0 -z-20 h-[52rem]" />
      <div aria-hidden className="hero-dots absolute inset-x-0 top-0 -z-10 h-[52rem]" />
      <Container>
        <Reveal>
          <SectionHeading tag={t.showcase.tag} title={t.showcase.title} body={t.showcase.body} className="max-w-3xl" />
        </Reveal>
      </Container>

      <ErpRing3D />

      <Container>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <span className="size-2 rounded-full bg-emerald-500" />
              {t.showcase.liveBadge}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink">{t.showcase.liveTitle}</h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-slate-600">{t.showcase.liveBody}</p>
          </Reveal>
          <Reveal delay={80}>
            <Link href="/showcase" className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-700 transition hover:gap-3">
              {t.showcase.seeAll}
              <Icon name="arrow" className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:mt-10 md:grid md:overflow-visible md:p-0 md:gap-x-8 md:gap-y-14 md:grid-cols-3">
          {FEATURED_LIVE.map((work, index) => (
            <Reveal key={work.slug} delay={index * 70} className="h-full w-[82%] shrink-0 snap-center md:w-auto">
              <LiveWorkCard work={work} label={t.showcase.liveBadge} openLabel={t.showcase.openLive} builtLabel={t.showcase.built} alt={t.showcase.previewAlt} />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-3 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <Reveal>
            <p className="text-sm font-semibold text-brand-700">{t.showcase.demoBadge}</p>
            <h3 className="mt-2 max-w-lg font-display text-2xl font-bold tracking-tight text-ink">{t.showcase.demoTitle}</h3>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-2xl leading-relaxed text-slate-600 lg:justify-self-end">{t.showcase.demoBody}</p>
          </Reveal>
        </div>

        <div className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:mt-10 md:grid md:overflow-visible md:p-0 md:gap-x-8 md:gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_DEMOS.map((demo, index) => (
            <Reveal key={demo.slug} delay={index * 60} className="h-full w-[82%] shrink-0 snap-center md:w-auto">
              <DemoWorkCard demo={demo} label={t.showcase.demoBadge} openLabel={t.showcase.openDemo} alt={t.showcase.previewAlt} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            {localeMore(DEMOS.length - featuredCount, t.showcase.more)}{" "}
            <Link href="/showcase" className="font-semibold text-brand-700 hover:underline">
              {t.showcase.moreLink}
            </Link>
          </p>
          <LineButton className="w-full sm:w-auto" trackingSource="homepage_showcase">{t.hero.ctaLine}</LineButton>
        </Reveal>
      </Container>
    </section>
  );
}

function LiveWorkCard({
  work,
  label,
  openLabel,
  builtLabel,
  alt,
}: {
  work: Demo;
  label: string;
  openLabel: string;
  builtLabel: string;
  alt: string;
}) {
  const { locale } = useLocale();
  const hasStudy = CASE_STUDY_SLUGS.some(slug => slug === work.slug);
  return (
    <article className="flex h-full flex-col">
      <a
        href={work.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-track-event="work_open"
        data-track-source="homepage_showcase"
        data-track-item={work.slug}
        data-track-kind="live"
        className="group block flex-1 focus:outline-none"
      >
        <div className="shot-frame relative aspect-16/10">
          <Image
            src={work.preview!}
            alt={`${alt} ${work.name}`}
            fill
            sizes="(max-width:768px) 100vw, 33vw"
            className="object-cover object-top transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]"
          />
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h4 className="font-display text-xl font-bold text-ink transition-colors group-hover:text-brand-700">{work.name}</h4>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-emerald-700">
            <span aria-hidden className="size-1.5 rounded-full bg-emerald-500" />
            {label}
          </span>
        </div>
        <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{work.tagline}</p>
        <p className="mt-3 text-sm text-slate-500">
          <span className="font-semibold text-slate-700">{builtLabel}</span> {work.features.join(" · ")}
        </p>
        {work.result ? <p className="mt-3 text-[15px] font-semibold leading-relaxed text-emerald-800">{work.result}</p> : null}
        {work.quote ? (
          <figure className="mt-4">
            <blockquote className="text-[15px] italic leading-relaxed text-slate-700">“{work.quote.text}”</blockquote>
            <figcaption className="mt-1.5 text-xs font-semibold text-slate-600">
              {work.quote.by} · <span className="font-normal">{work.quote.role}</span>
            </figcaption>
          </figure>
        ) : null}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-focus-visible:underline">
          {openLabel}
          <Icon name="arrow" className="size-3.5 -rotate-45 transition-transform group-hover:translate-x-0.5" />
        </span>
      </a>
      {hasStudy ? (
        <Link
          href={caseStudyPath(work.slug)}
          className="mt-2 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-ink underline decoration-brand-300 underline-offset-4 transition-colors hover:text-brand-700"
        >
          {caseStudyLabels[locale].read}
          <Icon name="arrow" className="size-4" />
        </Link>
      ) : null}
    </article>
  );
}

function DemoWorkCard({ demo, label, openLabel, alt }: { demo: Demo; label: string; openLabel: string; alt: string }) {
  return (
    <a
      href={demo.liveUrl ?? `/demo/${demo.slug}`}
      {...(demo.liveUrl?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-track-event="work_open"
      data-track-source="homepage_showcase"
      data-track-item={demo.slug}
      data-track-kind="demo"
      className="group flex h-full flex-col focus:outline-none"
    >
      <div className="shot-frame relative aspect-16/10">
        <Image
          src={demo.preview!}
          alt={`${alt} ${demo.name}`}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 ease-out-quart group-hover:scale-[1.03]"
        />
      </div>
      <p className="mt-5 text-xs font-semibold text-brand-600">{label}</p>
      <h4 className="mt-1 font-display text-lg font-bold text-ink transition-colors group-hover:text-brand-700">{demo.name}</h4>
      <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{demo.tagline}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-brand-700 group-focus-visible:underline">
        {openLabel}
        <Icon name="arrow" className="size-3.5 transition-transform group-hover:translate-x-1" />
      </span>
    </a>
  );
}

function localeMore(count: number, moreWord: string) {
  return `+ ${count} ${moreWord}`;
}
