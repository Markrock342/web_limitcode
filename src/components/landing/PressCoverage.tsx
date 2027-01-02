"use client";

import Image from "next/image";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Icon } from "@/components/Icon";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { PRESS_FEATURE } from "@/lib/press";

const DATE_LOCALES = {
  th: "th-TH-u-ca-gregory",
  en: "en-GB",
  zh: "zh-CN",
};

export function PressCoverage() {
  const { t, locale } = useLocale();
  const publishedDate = new Intl.DateTimeFormat(DATE_LOCALES[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Bangkok",
  }).format(new Date(PRESS_FEATURE.publishedAt));

  return (
    <section id="news" aria-labelledby="news-heading" className="scroll-mt-20 bg-canvas text-ink">
      <Container className="max-w-7xl!">
        <article aria-labelledby="press-feature-heading" className="relative">
          <div className="relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
            <Reveal variant="scale">
              <figure className="relative">
                <div className="relative overflow-hidden rounded-2xl">
                  <Image
                    src={PRESS_FEATURE.image}
                    alt={t.press.imageAlt}
                    width={PRESS_FEATURE.imageWidth}
                    height={PRESS_FEATURE.imageHeight}
                    sizes="(min-width: 1024px) 460px, 100vw"
                    loading="lazy"
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="relative mt-3 text-sm leading-relaxed text-slate-600">
                  {t.press.imageCredit} {PRESS_FEATURE.publisher}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={120}>
              <h2 id="news-heading" className="text-lg font-semibold text-brand-700">
                {t.press.title}
              </h2>
              <h3
                id="press-feature-heading"
                className="mt-4 text-pretty font-display text-[clamp(1.7rem,1.2rem+1.8vw,2.5rem)] font-bold leading-snug tracking-tight text-ink"
              >
                {t.press.featureTitle}
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-slate-700">{t.press.summary}</p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="inline-flex items-center">
                  <Image src={PRESS_FEATURE.logo} alt={PRESS_FEATURE.publisher} width={1204} height={153} sizes="132px" className="h-auto w-[132px]" />
                </span>
                <div className="text-sm leading-relaxed text-slate-600">
                  <p className="font-medium text-ink">{t.press.category}</p>
                  <p>
                    <time dateTime={PRESS_FEATURE.publishedAt}>{publishedDate}</time> · {t.press.byline}{" "}
                    <span lang="th">{PRESS_FEATURE.author}</span>
                  </p>
                </div>
              </div>

              <a
                href={PRESS_FEATURE.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby="press-external-note"
                className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
              >
                <span>{t.press.readMore}</span>
                <Icon name="arrow" className="size-4 shrink-0 -rotate-45" />
              </a>
              <p id="press-external-note" className="mt-3 text-sm leading-relaxed text-slate-600">
                {t.press.sourceNote}
              </p>
            </Reveal>
          </div>
        </article>
      </Container>
    </section>
  );
}
