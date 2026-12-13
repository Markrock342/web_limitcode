"use client";

import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Icon } from "@/components/Icon";
import { erpServiceCopy, ERP_SERVICE_PATH } from "@/lib/erp-service";
import { ERP_GUIDE_PATH } from "@/lib/erp-guide";
import { FACTORY_ERP_AI_PATH, factoryErpAiCopy } from "@/lib/factory-erp-ai";

export function ErpServiceTeaser() {
  const { locale } = useLocale();
  const copy = erpServiceCopy[locale];
  return (
    <div className="mt-12 grid gap-6 border-y border-ink/15 py-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
      <div>
        <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{copy.teaserTitle}</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{copy.teaser}</p>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row lg:flex-col lg:items-stretch">
        <Link
          href={ERP_SERVICE_PATH}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          {copy.readService}
          <Icon name="arrow" className="size-4" />
        </Link>
        <Link
          href={FACTORY_ERP_AI_PATH}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800"
        >
          {factoryErpAiCopy[locale].teaserLink}
          <Icon name="arrow" className="size-4" />
        </Link>
        <Link
          href={ERP_GUIDE_PATH}
          className="inline-flex min-h-11 items-center justify-center px-5 py-2.5 text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 transition hover:text-brand-800"
        >
          {locale === "th" ? "ดูตัวอย่างขั้นตอน ERP" : locale === "en" ? "See the ERP workflow" : "查看 ERP 流程示例"}
        </Link>
      </div>
    </div>
  );
}
