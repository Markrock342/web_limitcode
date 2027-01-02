"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container, SectionHeading } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { AiFlowDiagram } from "@/components/ai/AiFlowDiagram";
import { FACTORY_ERP_AI_DEMO, FACTORY_ERP_AI_PATH, factoryErpAiCopy } from "@/lib/factory-erp-ai";

/** Homepage entry point to the factory ERP + AI page, revealed on scroll. */
export function ErpAiSpotlight() {
  const { locale } = useLocale();
  const copy = factoryErpAiCopy[locale];

  return (
    <section id="erp-ai" data-analytics-region="erp-ai-spotlight" className="scroll-mt-20 overflow-hidden bg-canvas py-16 sm:py-24" aria-labelledby="erp-ai-spotlight-title">
      <Container className="max-w-7xl!">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading id="erp-ai-spotlight-title" title={copy.spotlightTitle} />
          <div>
            <p className="text-pretty text-lg leading-relaxed text-slate-600">{copy.spotlightBody}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href={FACTORY_ERP_AI_PATH}
                data-track-event="work_open"
                data-track-source="erp-ai-spotlight"
                data-track-label={copy.spotlightCta}
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
              >
                {copy.spotlightCta}
                <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={FACTORY_ERP_AI_DEMO}
                data-track-event="work_open"
                data-track-source="erp-ai-spotlight-demo"
                data-track-label={copy.spotlightDemo}
                className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
              >
                {copy.spotlightDemo}
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-5xl">
          <AiFlowDiagram sources={copy.aiSources} coreLabel={copy.aiCore} activeLabel={copy.flowActive} caption={copy.flowCaption} dragHint={copy.dragHint} />
        </div>
      </Container>
    </section>
  );
}
