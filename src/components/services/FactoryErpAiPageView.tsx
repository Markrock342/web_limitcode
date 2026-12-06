"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Reveal } from "@/components/Reveal";
import { AiFlowDiagram } from "@/components/ai/AiFlowDiagram";
import { FactoryPricing } from "./FactoryPricing";
import shotLcsErpAi from "../../../public/showcase/demos/lcs-erp-ai.jpg";
import shotLcsErpAuto from "../../../public/showcase/demos/lcs-erp-auto.jpg";
import shot88Outlet from "../../../public/showcase/demos/88-outlet.jpg";
import shotSiamSynergy from "../../../public/showcase/demos/siam-synergy.jpg";
import shotZetaSolar from "../../../public/showcase/demos/zeta-solar.jpg";

const DEMO_SHOTS = {
  "lcs-erp-ai": shotLcsErpAi,
  "lcs-erp-auto": shotLcsErpAuto,
  "88-outlet": shot88Outlet,
  "siam-synergy": shotSiamSynergy,
  "zeta-solar": shotZetaSolar,
} as const;
import { Container, LineButton, MessengerButton, SectionTag } from "@/components/ui";
import { ERP_SERVICE_PATH } from "@/lib/erp-service";
import {
  AI_MODELS,
  FACTORY_ERP_AI_POSTER,
  FACTORY_ERP_AI_VIDEO,
  factoryErpAiCopy,
  LIVE_DEMOS,
  FACTORY_ERP_AI_DEMO,
  FACTORY_ERP_AI_MANUAL,
} from "@/lib/factory-erp-ai";

function ModelLogo({ logo, dark, size }: { logo: string; dark: boolean; size: number }) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-full ${dark ? "bg-slate-900" : "bg-white ring-1 ring-slate-200"}`}
      style={{ width: size + 16, height: size + 16 }}
    >
      <Image src={logo} alt="" width={size} height={size} unoptimized className="object-contain" />
    </span>
  );
}

export function FactoryErpAiPageView() {
  const { locale } = useLocale();
  const copy = factoryErpAiCopy[locale];

  return (
    <main id="main-content" lang={locale === "zh" ? "zh-CN" : locale}>
      {/* Hero: copy + vertical intro video */}
      <section className="border-b border-slate-200 bg-[#f7f9fc] py-10 sm:py-16">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-9 flex flex-wrap gap-2 text-sm text-slate-500">
            <Link href="/" className="underline-offset-4 hover:underline">{copy.home}</Link>
            <span aria-hidden>/</span><span aria-current="page">{copy.tag}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="enter-up"><SectionTag>{copy.tag}</SectionTag></div>
              <h1 style={{ animationDelay: "80ms" }} className="enter-up mt-5 font-display text-[clamp(2rem,1.3rem+2.4vw,3.25rem)] font-bold leading-tight tracking-tight text-ink">
                {copy.heading}<span className="mt-2 block text-balance text-brand-700">{copy.headingDetail}</span>
              </h1>
              <p style={{ animationDelay: "160ms" }} className="enter-up mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">{copy.description}</p>
              <div style={{ animationDelay: "240ms" }} className="enter-up mt-7 flex flex-wrap items-center gap-4">
                <LineButton trackingSource="factory-erp-ai">{copy.consult}</LineButton>
                <MessengerButton trackingSource="factory-erp-ai">{copy.messengerCta}</MessengerButton>
                <a href={FACTORY_ERP_AI_DEMO} data-track-event="work_open" data-track-source="factory-erp-ai-hero" className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline underline-offset-4">{copy.demo} →</a>
                <a href={FACTORY_ERP_AI_MANUAL} target="_blank" rel="noopener" data-track-event="file_download" data-track-source="factory-erp-ai-hero" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-slate-700 underline underline-offset-4 hover:text-brand-700">{copy.manual} <span className="text-xs font-normal text-slate-500">({copy.manualMeta})</span></a>
              </div>
              <div style={{ animationDelay: "320ms" }} className="enter-up mt-8 flex flex-wrap items-center gap-3" aria-label={`${copy.worksWith} ${AI_MODELS.map((m) => m.name).join(", ")}`}>
                <span className="text-sm font-medium text-slate-500">{copy.worksWith}</span>
                {AI_MODELS.map((model) => (
                  <span key={model.name} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-ink shadow-sm">
                    <ModelLogo logo={model.logo} dark={model.dark} size={18} />
                    {model.name}
                  </span>
                ))}
              </div>
            </div>
            <figure style={{ animationDelay: "200ms" }} className="enter-up mx-auto w-full max-w-[340px]">
              <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-slate-900 p-1.5 shadow-[0_30px_70px_-30px_rgba(15,23,42,0.45)]">
                <video
                  className="block aspect-[9/16] w-full rounded-[22px] bg-slate-100 object-cover"
                  width={1080}
                  height={1920}
                  poster={FACTORY_ERP_AI_POSTER}
                  controls
                  playsInline
                  preload="none"
                  aria-label={copy.videoLabel}
                  data-testid="factory-erp-ai-video"
                >
                  <source src={FACTORY_ERP_AI_VIDEO} type="video/mp4" />
                  <a href={FACTORY_ERP_AI_VIDEO}>{copy.videoFallback}</a>
                </video>
              </div>
              <figcaption className="mt-3 text-center text-sm text-slate-500">{copy.videoCaption}</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        {/* Problem → solution */}
        <section aria-labelledby="factory-problems">
          <h2 id="factory-problems" className="font-display text-2xl font-bold text-ink">{copy.problemsTitle}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {copy.problems.map((item, index) => (
              <Reveal as="article" key={item.problem} delay={index * 90} className="border-t-2 border-orange-400 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">{copy.problemLabel}</p>
                <h3 className="mt-2 font-semibold leading-snug text-ink">{item.problem}</h3>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-brand-700">{copy.solutionLabel}</p>
                <p className="mt-2 leading-relaxed text-slate-600">{item.solution}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* AI connected to ERP — animated beams into the AI core and out to each model */}
        <section className="relative mt-24" aria-labelledby="factory-ai">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 -z-10 h-[520px] bg-[radial-gradient(closest-side,#e8f0fe,transparent)]" />
          <Reveal>
            <h2 id="factory-ai" className="font-display text-2xl font-bold text-ink sm:text-3xl">{copy.aiTitle}</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{copy.aiLead}</p>
          </Reveal>
          <div className="mt-10">
            <AiFlowDiagram sources={copy.aiSources} coreLabel={copy.aiCore} activeLabel={copy.flowActive} caption={copy.flowCaption} dragHint={copy.dragHint} />
          </div>
          <h3 className="mt-16 font-display text-xl font-bold text-ink">{copy.aiOutputsTitle}</h3>
          <ol className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {copy.aiOutputs.map((output, index) => (
              <Reveal as="li" key={output} delay={index * 90} className="border-t border-slate-200 pt-5">
                <span aria-hidden className="font-mono text-sm font-semibold text-orange-600">0{index + 1}</span>
                <p className="mt-2 leading-relaxed text-slate-700">{output}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14 max-w-3xl border-l-2 border-brand-500 pl-5">
            <h3 className="font-semibold text-ink">{copy.modelsTitle}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{copy.modelsLead}</p>
          </Reveal>
        </section>

        {/* Modules */}
        <section className="py-16" aria-labelledby="factory-modules">
          <h2 id="factory-modules" className="font-display text-2xl font-bold text-ink">{copy.modulesTitle}</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {copy.modules.map((module, index) => (
              <Reveal as="li" key={module.title} delay={(index % 3) * 90} className="border-t border-slate-200 pt-5">
                <p className="font-mono text-sm text-brand-700">0{index + 1}</p>
                <h3 className="mt-2 font-semibold text-ink">{module.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{module.body}</p>
              </Reveal>
            ))}
          </ul>
        </section>

      </Container>

      {/* Live demos — real dashboard screenshots on a full-bleed brand band */}
      <section
        aria-labelledby="factory-demos"
        className="relative overflow-hidden bg-[radial-gradient(900px_520px_at_8%_0%,rgba(96,165,250,0.55),transparent_60%),radial-gradient(760px_460px_at_100%_100%,rgba(249,115,22,0.45),transparent_60%),linear-gradient(135deg,#0b3ea8_0%,#1d5bd8_55%,#2563eb_100%)] py-16 text-white sm:py-24"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <Container className="relative">
          <Reveal className="max-w-3xl">
            <h2 id="factory-demos" className="font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] font-bold leading-tight tracking-tight">{copy.demosTitle}</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/75">{copy.demosLead}</p>
          </Reveal>
          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
            {LIVE_DEMOS.map((demo, index) => (
              <Reveal as="li" key={demo.url} delay={(index % 2) * 120} className="min-w-0">
                <a
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-event="work_open"
                  data-track-source="factory-erp-ai-demos"
                  data-track-label={demo.name}
                  className="group block rounded-2xl outline-none focus-visible:ring-4 focus-visible:ring-white/60 focus-visible:ring-offset-4 focus-visible:ring-offset-brand-700"
                >
                  <div className="overflow-hidden rounded-2xl bg-white/10 p-1.5 shadow-[0_30px_60px_-24px_rgba(2,6,23,0.65)] ring-1 ring-white/20 backdrop-blur transition duration-500 group-hover:-translate-y-1.5 group-hover:shadow-[0_40px_80px_-28px_rgba(2,6,23,0.75)]">
                    <div className="flex items-center gap-1.5 px-3 py-2">
                      <span className="size-2.5 rounded-full bg-white/35" /><span className="size-2.5 rounded-full bg-white/35" /><span className="size-2.5 rounded-full bg-white/35" />
                      <span className="ml-3 truncate rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white/70">{new URL(demo.url).hostname}</span>
                    </div>
                    <div className="overflow-hidden rounded-xl bg-white">
                      <Image
                        src={DEMO_SHOTS[demo.slug]}
                        alt={`${copy.demoShotAlt} ${demo.name}`}
                        sizes="(max-width: 767px) 100vw, 560px"
                        placeholder="blur"
                        className="aspect-[16/10] h-auto w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="flex flex-wrap items-center gap-2.5 text-xl font-bold">
                        {demo.name}
                        <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white/80">{copy.demoSample}</span>
                      </h3>
                      <p className="mt-2 leading-relaxed text-white/75">{copy.demoDescs[index]}</p>
                    </div>
                    <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm transition group-hover:bg-orange-500 group-hover:text-white">
                      {copy.demoOpen} <span aria-hidden>↗</span>
                      <span className="sr-only">{copy.demoNewTab}</span>
                    </span>
                  </div>
                </a>
                {demo.manual && (
                  <a href={demo.manual} target="_blank" rel="noopener" data-track-event="file_download" data-track-source="factory-erp-ai-demos" data-track-label={demo.name} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60">
                    {copy.manual} <span className="font-normal text-white/70">· {copy.manualMeta}</span>
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <FactoryPricing />

        {/* Steps */}
        <section className="border-y border-slate-200 py-12">
          <h2 className="font-display text-2xl font-bold text-ink">{copy.stepsTitle}</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {copy.steps.map((step, index) => (
              <li key={step.title}><p className="font-mono text-sm text-brand-700">0{index + 1}</p><h3 className="mt-3 font-semibold text-ink">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p></li>
            ))}
          </ol>
        </section>

        {/* FAQ */}
        <section className="grid gap-10 py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="factory-faq" className="font-display text-2xl font-bold text-ink">{copy.faqTitle}</h2>
            <Link href={ERP_SERVICE_PATH} className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand-700 underline underline-offset-4">{copy.erpLink} →</Link>
          </div>
          <div>
            <div>
              {copy.faq.map((item) => (
                <details key={item.q} className="border-b border-slate-200 py-5">
                  <summary className="cursor-pointer font-semibold leading-relaxed text-ink">{item.q}</summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </Container>

      <section className="border-t border-brand-100 bg-brand-50 py-12 sm:py-16">
        <Container>
          <h2 className="max-w-2xl font-display text-2xl font-bold text-ink">{copy.closingTitle}</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">{copy.closing}</p>
          <div className="mt-6 flex flex-wrap gap-3"><LineButton trackingSource="factory-erp-ai-footer">{copy.consult}</LineButton><MessengerButton trackingSource="factory-erp-ai-footer">{copy.messengerCta}</MessengerButton></div>
        </Container>
      </section>
    </main>
  );
}
