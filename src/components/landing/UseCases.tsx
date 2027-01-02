"use client";

import { USE_CASES } from "@/lib/site";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/Icon";

/** Today's problem on the left, what the system does about it on the right, one ruled line each. */
export function UseCases() {
  const { t } = useLocale();

  return (
    <section className="scroll-mt-20 bg-canvas py-16 sm:py-24">
      <Container className="max-w-7xl!">
        <SectionHeading title={t.useCases.title} body={t.useCases.body} />

        <div className="mt-12 hidden grid-cols-[1fr_3rem_1fr] gap-8 pb-3 text-sm font-semibold text-slate-600 lg:grid">
          <span>{t.useCases.before}</span>
          <span />
          <span>{t.useCases.after}</span>
        </div>
        <ul className="mt-10 border-t-2 border-ink lg:mt-0">
          {USE_CASES.map((u) => {
            const copy = t.useCases.items[u.id];
            return (
              <li key={u.id} className="grid gap-3 border-b border-ink/15 py-7 lg:grid-cols-[1fr_3rem_1fr] lg:items-center lg:gap-8">
                <div>
                  <h3 className="font-display text-xl font-bold text-ink">{copy.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-slate-600">{copy.pain}</p>
                </div>
                <Icon name="arrow" className="size-6 rotate-90 text-brand-600 lg:rotate-0" />
                <p className="text-pretty font-display text-xl font-semibold leading-snug text-brand-700 lg:text-2xl">{copy.fix}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
