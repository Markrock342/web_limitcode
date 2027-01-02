"use client";

import { SERVICES } from "@/lib/site";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container, SectionHeading } from "@/components/ui";
import { ErpServiceTeaser } from "@/components/services/ErpServiceTeaser";

/** Services as an index: name, what it covers, what is included, one ruled row each. */
export function Services() {
  const { t } = useLocale();

  return (
    <section id="services" className="scroll-mt-20 bg-white py-16 sm:py-24">
      <Container className="max-w-7xl!">
        <SectionHeading title={t.services.title} body={t.services.body} />
        <ErpServiceTeaser />
        <ul>
          {SERVICES.map((s) => {
            const copy = t.services.items[s.id as keyof typeof t.services.items];
            return (
              <li key={s.id} className="grid gap-4 border-b border-ink/15 py-8 lg:grid-cols-[1.1fr_1.3fr_1.2fr] lg:gap-10">
                <h3 className="text-balance font-display text-2xl font-bold leading-snug text-ink">{copy.title}</h3>
                <p className="text-pretty text-[17px] leading-relaxed text-slate-600">{copy.desc}</p>
                <ul className="grid grid-cols-2 content-start gap-x-6 gap-y-2">
                  {copy.points.map((p) => (
                    <li key={p} className="text-[15px] font-medium leading-relaxed text-slate-700">
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
