"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import { Icon } from "@/components/Icon";
import { Container, LineButton, SectionHeading } from "@/components/ui";
import type { IconName } from "@/lib/site";

const PLANS = [
  { id: "erp", icon: "dashboard" },
  { id: "website", icon: "globe" },
  { id: "booking", icon: "calendar" },
  { id: "crm", icon: "layers" },
] as const satisfies ReadonlyArray<{ id: "erp" | "website" | "booking" | "crm"; icon: IconName }>;

export function Pricing() {
  const { t } = useLocale();

  return (
    <section
      id="pricing"
      data-analytics-region="pricing"
      data-track-view="pricing_view"
      data-track-source="homepage"
      className="scroll-mt-20 bg-brand-50 py-16 text-ink sm:py-24"
    >
      <Container className="max-w-7xl!">
        <SectionHeading title={t.pricing.title} body={t.pricing.body} />

        <div className="mt-12">
          <div className="border-t-2 border-ink">
            <div className="hidden grid-cols-[1.15fr_1.35fr_0.9fr] gap-8 border-b border-ink/15 py-4 text-sm font-semibold text-slate-600 lg:grid">
              <span>{t.pricing.columns.scope}</span>
              <span>{t.pricing.includes}</span>
              <span className="text-right">{t.pricing.estimate}</span>
            </div>

            {PLANS.map((plan) => {
              const copy = t.pricing.packages[plan.id];
              const featured = plan.id === "booking";

              return (
                <article
                  key={plan.id}
                  className="grid gap-6 border-b border-ink/15 py-9 lg:grid-cols-[1.15fr_1.35fr_0.9fr] lg:gap-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Icon name={plan.icon} className="size-6 text-brand-600" />
                      <h3 className="font-display text-2xl font-bold">{copy.title}</h3>
                      {featured ? (
                        <span className="rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">
                          {t.pricing.recommended}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-3 leading-relaxed text-slate-700">{copy.desc}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      <span className="font-semibold text-ink">{t.pricing.fit}:</span> {copy.fit}
                    </p>
                  </div>

                  <ul className="grid content-start gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {copy.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-slate-700">
                        <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="lg:text-right">
                    <p className="text-sm font-medium text-slate-600 lg:hidden">{t.pricing.estimate}</p>
                    <p className="mt-1 whitespace-nowrap font-display text-[1.9rem] font-extrabold leading-tight tracking-tight tabular-nums text-brand-700 lg:mt-0 lg:text-[1.7rem] xl:text-[2rem]">
                      {copy.range}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{t.pricing.currency}</p>
                  </div>
                </article>
              );
            })}

            <div className="grid gap-6 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
              <div>
                <p className="text-sm font-semibold">{t.pricing.scopeNoteLabel}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{t.pricing.scopeNote}</p>
              </div>
              <div>
                <p className="font-display text-base font-bold">{t.pricing.prepareTitle}</p>
                <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1">
                  {t.pricing.prepare.map((item) => (
                    <li key={item} className="text-sm font-medium text-slate-700 after:ml-2 after:text-slate-400 after:content-['·'] last:after:content-none">
                      {item}
                    </li>
                  ))}
                </ul>
                <LineButton className="mt-5 w-full sm:w-auto" trackingSource="pricing">{t.pricing.cta}</LineButton>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
