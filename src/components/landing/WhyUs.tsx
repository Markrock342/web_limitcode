"use client";

import { WHY } from "@/lib/site";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Card, Container, LineButton, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Icon } from "@/components/Icon";

export function WhyUs() {
  const { t } = useLocale();

  return (
    <section id="why" data-analytics-region="why_us" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <Container className="max-w-7xl! grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14">
        <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
          <SectionHeading title={t.why.title} body={t.why.body} />
          <div className="mt-8 hidden lg:block">
            <LineButton trackingSource="why_us">{t.why.line}</LineButton>
          </div>
        </Reveal>

        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {WHY.map((w, i) => {
            const copy = t.why.items[w.id];
            return (
              <Reveal as="li" key={w.id} delay={(i % 2) * 60}>
                <Card className="h-full">
                  <h3 className="flex items-center gap-3 font-display text-lg font-bold text-ink">
                    <Icon name={w.icon} className="size-5 shrink-0 text-brand-600" />
                    {copy.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{copy.desc}</p>
                </Card>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
