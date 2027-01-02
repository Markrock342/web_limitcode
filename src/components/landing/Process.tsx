"use client";

import { PROCESS } from "@/lib/site";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

/** Process as one vertical track: a brand rail runs through every step, the step's own words carry the row. */
export function Process() {
  const { t } = useLocale();

  return (
    <section id="process" className="scroll-mt-20 bg-canvas py-16 sm:py-24">
      <Container className="max-w-7xl! grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:self-start">
          <SectionHeading title={t.process.title} body={t.process.body} />
        </Reveal>

        <ol className="process-track relative">
          {PROCESS.map((p, i) => {
            const copy = t.process.items[p.step as keyof typeof t.process.items];
            const last = i === PROCESS.length - 1;
            return (
              <Reveal
                as="li"
                key={p.step}
                delay={i * 70}
                className={`relative grid grid-cols-[3.25rem_1fr] gap-x-5 sm:grid-cols-[4.5rem_1fr] sm:gap-x-8 ${last ? "" : "pb-10 sm:pb-12"}`}
              >
                <span aria-hidden className="process-node">
                  {Number(p.step)}
                </span>
                <div className="pt-1.5 sm:pt-3">
                  <h3 className="text-balance font-display text-xl font-bold leading-snug text-ink sm:text-2xl">{copy.title}</h3>
                  <p className="mt-2 max-w-xl text-pretty text-[15px] leading-relaxed text-slate-600 sm:text-base">{copy.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
