"use client";

import Image from "next/image";
import dashboard from "../../../public/showcase/erp/dashboard.jpg";
import phoneDashboard from "../../../public/showcase/erp/phone-dashboard.jpg";
import phoneBoard from "../../../public/showcase/erp/phone-board.jpg";
import workOrder from "../../../public/showcase/erp/tablet-work-order.jpg";
import { LINE_ID } from "@/lib/site";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/config";
import { Container, GhostButton, LineButton } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { BrandWordmark, Logo } from "@/components/Logo";
import { Typewriter } from "@/components/Typewriter";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const COPY: Record<Locale, { monitor: string; tablet: string; phone: string; note: string }> = {
  th: {
    monitor: "หน้าภาพรวมธุรกิจของ LCS ERP + AI พร้อมสรุปงานประจำวัน",
    tablet: "ใบสั่งผลิตบนแท็บเล็ต แสดงขั้นตอน เครื่องจักร และความคืบหน้า",
    phone: "บอร์ดงานผลิตบนมือถือ",
    note: "หน้าจอจริงจากเดโม LCS ERP + AI · ข้อมูลตัวอย่าง",
  },
  en: {
    monitor: "LCS ERP + AI business overview with the daily summary",
    tablet: "A work order on a tablet with its steps, machines and progress",
    phone: "The production board on a phone",
    note: "Real screens from the LCS ERP + AI demo · sample data",
  },
  zh: {
    monitor: "LCS ERP + AI 业务总览与每日摘要",
    tablet: "平板上的生产工单，显示工序、设备与进度",
    phone: "手机上的生产看板",
    note: "LCS ERP + AI 演示系统的真实界面 · 示例数据",
  },
};

export function Hero() {
  const { t, locale } = useLocale();
  const copy = COPY[locale] ?? COPY.th;

  const phrases = [...t.hero.phrases];

  return (
    <section className="relative isolate overflow-hidden" data-analytics-region="hero">
      <div aria-hidden className="hero-backdrop absolute inset-0 -z-20" />
      <div aria-hidden className="hero-dots absolute inset-0 -z-10" />

      <Container className="grid gap-10 pt-6 sm:pt-14 lg:grid-cols-2 lg:items-center lg:gap-8 lg:pt-16">
        <div className="min-w-0 lg:pr-10">
          <div className="hero-in flex items-center gap-3" style={delay(0)}>
            {/* the bar above already carries the name on phones */}
            <span className="hidden shrink-0 md:block">
              <Logo className="size-10" />
            </span>
            <div className="min-w-0">
              <span className="hidden md:block">
                <BrandWordmark className="text-base" />
              </span>
              <p className="text-sm text-slate-600">{t.hero.eyebrow}</p>
            </div>
          </div>

          <h1
            className="hero-in mt-3 font-display md:mt-6 text-[clamp(2.5rem,1.4rem+3vw,3.6rem)] font-extrabold leading-[1.14] tracking-tight text-ink"
            style={delay(80)}
          >
            <span className="block">{t.hero.lead}</span>
            <span className="block min-h-[1.14em] text-brand-600">
              <Typewriter key={phrases.join("|")} phrases={phrases} />
            </span>
            {t.hero.trail ? <span className="block">{t.hero.trail}</span> : null}
          </h1>

          <p className="hero-in mt-4 max-w-xl md:mt-6 text-pretty text-lg leading-relaxed text-slate-600" style={delay(160)}>
            {t.hero.body}
          </p>

          <div className="hero-in mt-6 flex flex-col gap-3 md:mt-8 sm:flex-row sm:items-center" style={delay(240)}>
            <LineButton className="btn-sheen-auto w-full sm:w-auto" trackingSource="hero">
              {t.hero.ctaLine}
            </LineButton>
            <GhostButton href="/showcase" className="w-full sm:w-auto">
              {t.hero.ctaGhost}
              <Icon name="arrow" className="size-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-1" />
            </GhostButton>
          </div>

          <p className="hero-in mt-4 text-sm text-slate-600" style={delay(280)}>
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
                  <dd className="text-xs text-slate-600">{stat.v}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        {/* phones: the ERP as it looks in the reader's own hand */}
        <div data-hero-phones className="hero-stage relative mx-auto h-[25rem] w-full max-w-sm overflow-hidden md:hidden">
          <div className="device device-hand stage-in absolute right-[2%] top-12 w-[52%]" style={delay(160)}>
            <Image src={phoneBoard} alt={copy.phone} sizes="(max-width:767px) 52vw, 1px" loading="eager" />
          </div>
          <div className="device device-hand stage-in absolute left-[2%] top-2 w-[60%]" style={delay(60)}>
            <Image src={phoneDashboard} alt={copy.monitor} sizes="(max-width:767px) 60vw, 1px" loading="eager" fetchPriority="high" />
          </div>
        </div>

        <div data-hero-stage className="hero-stage relative hidden md:block lg:mr-[calc((72rem-100vw)/2-9vw)]">
          <div className="device device-monitor stage-in sm:ml-[8%] lg:ml-[6%]" style={delay(60)}>
            <Image src={dashboard} alt={copy.monitor} sizes="(min-width:1024px) 64vw, (min-width:768px) 92vw, 1px" />
          </div>
          <div className="device device-tablet stage-in absolute -bottom-[7%] left-0 hidden w-[50%] sm:block lg:-left-[7%] lg:w-[49%]" style={delay(200)}>
            <Image src={workOrder} alt={copy.tablet} sizes="(min-width:1024px) 34vw, (min-width:768px) 50vw, 1px" />
          </div>
          <div className="device device-phone stage-in absolute -bottom-[14%] right-[27%] w-[24%] sm:-bottom-[10%] sm:right-[3%] sm:w-[19%] lg:right-[28%] lg:w-[15%]" style={delay(320)}>
            <Image src={phoneBoard} alt={copy.phone} sizes="(min-width:1024px) 11vw, (min-width:768px) 19vw, 1px" />
          </div>
        </div>
      </Container>
      <Container>
        <p className="pb-5 pt-4 text-sm text-slate-600 md:pb-8 md:pt-[calc(6vw+1.5rem)] lg:pt-16 lg:text-right">{copy.note}</p>
      </Container>
    </section>
  );
}
