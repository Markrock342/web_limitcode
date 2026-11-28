"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Reveal } from "@/components/Reveal";
import { AiFlowDiagram } from "@/components/ai/AiFlowDiagram";
import { Container, LineButton, SectionTag } from "@/components/ui";
import { ERP_SERVICE_PATH } from "@/lib/erp-service";
import {
  AI_MODELS,
  FACTORY_ERP_AI_POSTER,
  FACTORY_ERP_AI_VIDEO,
  factoryErpAiCopy,
  LIVE_DEMOS,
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
                <Link href="/demo/erp" className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline underline-offset-4">{copy.demo} →</Link>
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
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {copy.problems.map((item, index) => (
              <Reveal as="article" key={item.problem} delay={index * 90} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-600">{copy.problemLabel}</p>
                <h3 className="mt-2 font-semibold leading-snug text-ink">{item.problem}</h3>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-brand-700">{copy.solutionLabel}</p>
                <p className="mt-2 leading-relaxed text-slate-600">{item.solution}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* AI connected to ERP — animated beams into the AI core and out to each model */}
        <section className="mt-16 overflow-hidden rounded-3xl border border-slate-200 bg-[radial-gradient(900px_420px_at_50%_0%,#e8f0fe,transparent_70%),#f7f9fc] p-6 sm:p-10" aria-labelledby="factory-ai">
          <Reveal>
            <h2 id="factory-ai" className="font-display text-2xl font-bold text-ink sm:text-3xl">{copy.aiTitle}</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{copy.aiLead}</p>
          </Reveal>
          <div className="mt-10">
            <AiFlowDiagram sources={copy.aiSources} coreLabel={copy.aiCore} activeLabel={copy.flowActive} caption={copy.flowCaption} />
          </div>
          <h3 className="mt-12 font-display text-xl font-bold text-ink">{copy.aiOutputsTitle}</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {copy.aiOutputs.map((output, index) => (
              <Reveal as="li" key={output} delay={index * 90} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span aria-hidden className="grid size-9 place-items-center rounded-xl bg-orange-50 font-mono text-sm font-bold text-orange-600">0{index + 1}</span>
                <p className="mt-3 leading-relaxed text-slate-700">{output}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8 rounded-2xl border border-brand-100 bg-white/80 p-5 sm:p-6">
            <h3 className="font-semibold text-ink">{copy.modelsTitle}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{copy.modelsLead}</p>
          </Reveal>
        </section>

        {/* Modules */}
        <section className="py-16" aria-labelledby="factory-modules">
          <h2 id="factory-modules" className="font-display text-2xl font-bold text-ink">{copy.modulesTitle}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {copy.modules.map((module, index) => (
              <Reveal as="li" key={module.title} delay={(index % 3) * 90} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="font-mono text-sm text-brand-700">0{index + 1}</p>
                <h3 className="mt-2 font-semibold text-ink">{module.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{module.body}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Live demos */}
        <section className="border-t border-slate-200 py-14" aria-labelledby="factory-demos">
          <h2 id="factory-demos" className="font-display text-2xl font-bold text-ink">{copy.demosTitle}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">{copy.demosLead}</p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {LIVE_DEMOS.map((demo, index) => (
              <Reveal as="li" key={demo.url} delay={(index % 2) * 90}>
                <a
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-event="work_open"
                  data-track-source="factory-erp-ai-demos"
                  data-track-label={demo.name}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
                >
                  <h3 className="text-lg font-bold text-ink">{demo.name}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-slate-600">{copy.demoDescs[index]}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-700">
                    {copy.demoOpen} <span aria-hidden className="transition group-hover:translate-x-0.5">↗</span>
                    <span className="sr-only">{copy.demoNewTab}</span>
                  </span>
                  <span className="mt-1 truncate font-mono text-xs text-slate-400">{new URL(demo.url).hostname}</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Steps */}
        <section className="border-y border-slate-200 py-12">
          <h2 className="font-display text-2xl font-bold text-ink">{copy.stepsTitle}</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {copy.steps.map((step, index) => (
              <li key={step.title}><p className="font-mono text-sm text-brand-700">0{index + 1}</p><h3 className="mt-3 font-semibold text-ink">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p></li>
            ))}
          </ol>
        </section>

        {/* Price + FAQ */}
        <section className="grid gap-10 py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">{copy.priceTitle}</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{copy.price}</p>
            <Link href={ERP_SERVICE_PATH} className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand-700 underline underline-offset-4">{copy.erpLink} →</Link>
          </div>
          <div aria-labelledby="factory-faq">
            <h2 id="factory-faq" className="font-display text-2xl font-bold text-ink">{copy.faqTitle}</h2>
            <div className="mt-4">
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
          <div className="mt-6"><LineButton trackingSource="factory-erp-ai-footer">{copy.consult}</LineButton></div>
        </Container>
      </section>
    </main>
  );
}
