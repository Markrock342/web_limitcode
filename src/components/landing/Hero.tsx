"use client";

import Image from "next/image";
import dashboard from "../../../public/showcase/erp/dashboard.jpg";
import phoneBoard from "../../../public/showcase/erp/phone-board.jpg";
import workOrder from "../../../public/showcase/erp/tablet-work-order.jpg";
import { LINE_ID } from "@/lib/site";
import { FACTORY_ERP_AI_DEMO } from "@/lib/factory-erp-ai";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/config";
import { Container, LineButton } from "@/components/ui";
import { Icon } from "@/components/Icon";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const COPY: Record<Locale, { demo: string; monitor: string; tablet: string; phone: string; note: string }> = {
  th: {
    demo: "ลองเดโม ERP",
    monitor: "หน้าภาพรวมธุรกิจของ LCS ERP + AI พร้อมสรุปงานประจำวัน",
    tablet: "ใบสั่งผลิตบนแท็บเล็ต แสดงขั้นตอน เครื่องจักร และความคืบหน้า",
    phone: "บอร์ดงานผลิตบนมือถือ",
    note: "หน้าจอจริงจากเดโม LCS ERP + AI · ข้อมูลตัวอย่าง",
  },
  en: {
    demo: "Try the ERP demo",
    monitor: "LCS ERP + AI business overview with the daily summary",
    tablet: "A work order on a tablet with its steps, machines and progress",
    phone: "The production board on a phone",
    note: "Real screens from the LCS ERP + AI demo · sample data",
  },
  zh: {
    demo: "试用 ERP 演示",
    monitor: "LCS ERP + AI 业务总览与每日摘要",
    tablet: "平板上的生产工单，显示工序、设备与进度",
    phone: "手机上的生产看板",
    note: "LCS ERP + AI 演示系统的真实界面 · 示例数据",
  },
};

export function Hero() {
  const { t, locale } = useLocale();
  const copy = COPY[locale] ?? COPY.th;

  return (
    <section className="relative isolate overflow-hidden bg-white" data-analytics-region="hero">
      {/* the blue field stops short of the screens, so they stand over its lower edge */}
      <div aria-hidden className="absolute inset-x-0 top-0 bottom-[calc(9vw+3.25rem)] -z-10 bg-brand-600 lg:bottom-28" />

      <Container className="max-w-7xl! grid gap-10 pt-12 sm:pt-16 lg:grid-cols-2 lg:gap-5 lg:pt-20">
        <div className="min-w-0 text-white lg:pb-52 lg:pt-6">
          <h1
            className={`hero-in text-balance font-display font-bold leading-[1.12] tracking-tight ${
              locale === "en" ? "text-[clamp(2.4rem,1.6rem+2.8vw,4rem)]" : "text-[clamp(2.6rem,1.5rem+4.4vw,5rem)]"
            }`}
            style={delay(0)}
          >
            {t.hero.lead}
            {/* Thai joins the two words; English and Chinese need the gap before "ERP" */}
            {locale === "th" ? "" : " "}
            {t.hero.phrases[0]}
            {t.hero.trail ? <span className={locale === "th" ? "block" : ""}> {t.hero.trail}</span> : null}
          </h1>
          <p className="hero-in mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/90" style={delay(80)}>
            {t.hero.body}
          </p>
          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row" style={delay(160)}>
            <LineButton className="bg-white! text-ink! [&>svg:first-child]:text-[#06C755]" trackingSource="hero">
              {t.hero.ctaLine}
            </LineButton>
            <a
              href={FACTORY_ERP_AI_DEMO}
              data-track-event="work_open"
              data-track-source="hero"
              data-track-item="erp-ai"
              data-track-kind="demo"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white transition-colors hover:bg-brand-900 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
            >
              {copy.demo}
              <Icon name="arrow" className="size-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-1" />
            </a>
          </div>
          <p className="hero-in mt-5 text-sm text-white/85" style={delay(220)}>
            {t.hero.lineHint} <span className="font-semibold text-white">{LINE_ID}</span>
          </p>
        </div>

        <div data-hero-stage className="hero-stage relative -mr-[32%] sm:mr-0 lg:mr-[calc((80rem-100vw)/2-9vw)] lg:self-end">
          <div className="device device-monitor stage-in sm:ml-[8%] lg:ml-[6%]" style={delay(60)}>
            <Image src={dashboard} alt={copy.monitor} sizes="(min-width:1024px) 64vw, 125vw" loading="eager" fetchPriority="high" />
          </div>
          <div className="device device-tablet stage-in absolute -bottom-[7%] left-0 hidden w-[50%] sm:block lg:-left-[7%] lg:w-[49%]" style={delay(200)}>
            <Image src={workOrder} alt={copy.tablet} sizes="(min-width:1024px) 34vw, 50vw" loading="eager" />
          </div>
          <div className="device device-phone stage-in absolute -bottom-[14%] right-[27%] w-[24%] sm:-bottom-[10%] sm:right-[3%] sm:w-[19%] lg:right-[28%] lg:w-[15%]" style={delay(320)}>
            <Image src={phoneBoard} alt={copy.phone} sizes="(min-width:1024px) 11vw, 19vw" loading="eager" />
          </div>
        </div>
      </Container>
      <Container className="max-w-7xl!">
        <p className="pb-6 pt-[calc(6vw+1.5rem)] text-sm text-slate-600 lg:pt-20 lg:text-right">{copy.note}</p>
      </Container>
    </section>
  );
}
