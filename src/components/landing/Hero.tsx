"use client";

import { LINE_ID } from "@/lib/site";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Container, LineButton, GhostButton } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { BrandWordmark, Logo } from "@/components/Logo";
import { Typewriter } from "@/components/Typewriter";
import { ErpRing3D } from "@/components/landing/ErpRing3D";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  const { t } = useLocale();
  const phrases = [...t.hero.phrases];

  return (
    <section className="relative isolate overflow-hidden" data-analytics-region="hero">
      <div aria-hidden className="hero-backdrop absolute inset-0 -z-20" />
      <div aria-hidden className="hero-dots absolute inset-0 -z-10" />

      <Container className="grid items-end gap-10 pb-6 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pt-16">
        <div className="min-w-0">
          <div className="hero-in flex items-center gap-3" style={delay(0)}>
            <Logo className="size-10 shrink-0" />
            <div className="min-w-0">
              <BrandWordmark className="text-base" />
              <p className="text-sm text-slate-600">{t.hero.eyebrow}</p>
            </div>
          </div>

          <h1
            className="hero-in mt-6 font-display text-[clamp(2.1rem,1.4rem+3.6vw,3.9rem)] font-extrabold leading-[1.12] tracking-tight text-ink"
            style={delay(80)}
          >
            <span className="block">
              {t.hero.lead}{" "}
              <span className="inline-block min-h-[1.12em] max-w-full text-brand-600">
                <Typewriter key={phrases.join("|")} phrases={phrases} />
              </span>
            </span>
            {t.hero.trail ? <span className="block">{t.hero.trail}</span> : null}
          </h1>

        </div>

        <div className="min-w-0 lg:pb-3">
          <p className="hero-in max-w-xl text-pretty text-lg leading-relaxed text-slate-600" style={delay(160)}>
            {t.hero.body}
          </p>

          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(240)}>
            <LineButton className="btn-sheen-auto w-full sm:w-auto" trackingSource="hero">
              {t.hero.ctaLine}
            </LineButton>
            <GhostButton href="/showcase" className="w-full sm:w-auto">
              {t.hero.ctaGhost}
              <Icon name="arrow" className="size-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-1" />
            </GhostButton>
          </div>

          <p className="hero-in mt-4 text-sm text-slate-500" style={delay(280)}>
            {t.hero.lineHint} <span className="font-semibold text-ink">{LINE_ID}</span>
          </p>

          <dl
            className="hero-in mt-8 hidden max-w-xl gap-x-6 gap-y-3 border-t border-line pt-5 sm:flex sm:flex-wrap"
            style={delay(340)}
          >
            {t.why.stats.map((stat) => (
              <div key={stat.k} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                  <Icon name="check" className="size-3" />
                </span>
                <div className="min-w-0">
                  <dt className="text-sm font-semibold text-ink">{stat.k}</dt>
                  <dd className="text-xs text-slate-500">{stat.v}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </Container>

      <div className="hero-in relative" style={delay(200)}>
        <ErpRing3D />
      </div>
    </section>
  );
}
