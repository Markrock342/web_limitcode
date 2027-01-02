"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { AiFlowDiagram } from "@/components/ai/AiFlowDiagram";
import { FACTORY_ERP_AI_DEMO, FACTORY_ERP_AI_PATH, factoryErpAiCopy } from "@/lib/factory-erp-ai";

/** Homepage entry point to the factory ERP + AI page, revealed on scroll. */
export function ErpAiSpotlight() {
  const { locale } = useLocale();
  const copy = factoryErpAiCopy[locale];

  return (
    <section id="erp-ai" data-analytics-region="erp-ai-spotlight" className="overflow-hidden bg-white py-14 sm:py-20" aria-labelledby="erp-ai-spotlight-title">
      <Container>
        <div className="relative py-6 sm:py-10">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 -z-0 h-[480px] bg-[radial-gradient(closest-side,#e8f0fe,transparent)]" />
          <Reveal className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-xs font-semibold text-orange-700 sm:text-sm">
              <span aria-hidden className="size-1.5 rounded-full bg-orange-500" />
              {copy.spotlightTag}
            </span>
            <h2 id="erp-ai-spotlight-title" className="mt-5 text-balance font-display text-[clamp(1.6rem,1.2rem+1.6vw,2.5rem)] font-bold leading-tight tracking-tight text-ink">
              {copy.spotlightTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-slate-600 sm:text-lg">{copy.spotlightBody}</p>
          </Reveal>

          <div className="relative mx-auto mt-10 max-w-4xl">
            <AiFlowDiagram sources={copy.aiSources} coreLabel={copy.aiCore} activeLabel={copy.flowActive} caption={copy.flowCaption} dragHint={copy.dragHint} />
          </div>

          <Reveal className="relative mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={FACTORY_ERP_AI_DEMO}
              data-track-event="work_open"
              data-track-source="erp-ai-spotlight-demo"
              data-track-label={copy.spotlightDemo}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-brand-200 bg-white px-6 py-3 font-semibold text-brand-700 shadow-soft transition hover:-translate-y-0.5 hover:border-brand-400 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
            >
              {copy.spotlightDemo}
            </a>
            <Link
              href={FACTORY_ERP_AI_PATH}
              data-track-event="work_open"
              data-track-source="erp-ai-spotlight"
              data-track-label={copy.spotlightCta}
              className="btn-sheen group inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-700 px-6 py-3 font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-800 hover:shadow-lift focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
            >
              {copy.spotlightCta}
              <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
