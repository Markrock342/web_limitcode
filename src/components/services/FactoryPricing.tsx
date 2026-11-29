"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import { LineGlyph } from "@/components/ui";
import { LINE_URL } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import {
  factoryPricingCopy,
  MODULE_GROUPS,
  PACKAGE_IDS,
  priceLabel,
  RECOMMENDED,
  type Cell,
} from "@/lib/factory-pricing";

/** Pill for one comparison cell — solid for included, outlined for basic, tinted for extended/add-on. */
function CellBadge({ value, label }: { value: Cell; label: string }) {
  if (value === "no") return <span className="text-slate-300" aria-label={label}>—</span>;
  const tone: Record<Exclude<Cell, "no">, string> = {
    inc: "bg-brand-600 text-white",
    basic: "border border-brand-500 text-brand-700 bg-white",
    ext: "bg-brand-100 text-brand-700",
    addon: "bg-orange-50 text-orange-700 border border-orange-200",
  };
  return <span className={`inline-flex min-w-14 justify-center rounded-full px-2.5 py-1 text-xs font-semibold ${tone[value]}`}>{label}</span>;
}

export function FactoryPricing() {
  const { locale } = useLocale();
  const copy = factoryPricingCopy[locale];

  return (
    <section id="pricing-packages" aria-labelledby="factory-pricing-title" className="py-16 sm:py-20">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">{copy.tag}</p>
        <h2 id="factory-pricing-title" className="mt-3 font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.6rem)] font-bold leading-tight tracking-tight text-ink">
          {copy.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{copy.lead}</p>
      </Reveal>

      {/* Package overview */}
      <ol className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-3 sm:mx-0 sm:px-0 xl:-mx-14 xl:grid xl:grid-cols-5 xl:overflow-visible xl:pb-0">
        {PACKAGE_IDS.map((id, index) => {
          const pkg = copy.packages[id];
          const featured = id === RECOMMENDED;
          return (
            <Reveal
              as="li"
              key={id}
              delay={index * 70}
              className={`relative flex w-[78%] shrink-0 snap-start flex-col rounded-2xl p-5 sm:w-[46%] lg:w-[31%] xl:w-auto ${
                featured
                  ? "bg-gradient-to-b from-brand-700 to-brand-600 text-white shadow-[0_24px_50px_-24px_rgba(29,91,216,0.8)]"
                  : "border border-slate-200 bg-white"
              }`}
            >
              {featured && (
                <span className="absolute -top-3 left-5 rounded-full bg-orange-500 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                  {copy.recommended}
                </span>
              )}
              <h3 className={`font-display text-lg font-bold ${featured ? "text-white" : "text-ink"}`}>{pkg.name}</h3>
              <p className={`mt-1 min-h-10 text-sm leading-snug ${featured ? "text-white/80" : "text-slate-500"}`}>{pkg.tagline}</p>
              <p className="mt-4">
                <span className={`block text-xs ${featured ? "text-white/70" : "text-slate-500"}`}>{copy.from}</span>
                <span className="font-display text-[1.7rem] font-bold leading-none tracking-tight">{priceLabel(id, locale)}</span>
                <span className={`ml-1.5 text-sm ${featured ? "text-white/80" : "text-slate-500"}`}>{copy.currency}</span>
              </p>
              <dl className={`mt-4 grid grid-cols-2 gap-3 border-t pt-4 text-xs ${featured ? "border-white/20 text-white/70" : "border-slate-100 text-slate-500"}`}>
                <div><dt>{copy.usersLabel}</dt><dd className={`mt-0.5 text-sm font-semibold ${featured ? "text-white" : "text-ink"}`}>{pkg.users}</dd></div>
                <div><dt>{copy.timelineShort}</dt><dd className={`mt-0.5 text-sm font-semibold ${featured ? "text-white" : "text-ink"}`}>{pkg.timeline}</dd></div>
              </dl>
              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden className={`mt-0.5 size-4 shrink-0 ${featured ? "text-orange-300" : "text-brand-600"}`}>
                      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
                    </svg>
                    <span className={featured ? "text-white" : "text-slate-700"}>{h}</span>
                  </li>
                ))}
              </ul>
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-track-event="line_click"
                data-track-source={`factory-pricing-${id}`}
                data-track-label={`${copy.quote} · ${pkg.name}`}
                className={`mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-[#06C755]/30 ${
                  featured ? "bg-[#06C755] text-white hover:bg-[#05b34c]" : "border border-[#06C755]/40 text-[#05964a] hover:bg-[#06C755]/5"
                }`}
              >
                <LineGlyph className="size-4" />
                {copy.quote}
              </a>
            </Reveal>
          );
        })}
      </ol>

      {/* Module comparison */}
      <Reveal className="mt-16">
        <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{copy.compareTitle}</h3>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500" aria-hidden>
          {(["inc", "basic", "ext", "addon", "no"] as Cell[]).map((c) => (
            <li key={c} className="flex items-center gap-2"><CellBadge value={c} label={copy.legend[c]} />{c === "no" ? copy.legend.no : null}</li>
          ))}
        </ul>
      </Reveal>
      <div className="-mx-5 mt-6 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <table data-testid="factory-pricing-table" className="w-full min-w-[680px] table-fixed border-collapse text-[13px] sm:text-sm">
          <caption className="sr-only">{copy.compareTitle}</caption>
          <thead>
            <tr className="border-b-2 border-slate-200 bg-slate-50">
              <th scope="col" className="sticky left-0 z-10 w-40 bg-slate-50 px-3 py-3.5 text-left font-semibold text-ink sm:w-[36%] sm:px-4">{copy.moduleColumn}</th>
              {PACKAGE_IDS.map((id) => (
                <th
                  key={id}
                  scope="col"
                  className={`px-2 py-3.5 text-center font-semibold ${id === RECOMMENDED ? "bg-brand-50 text-brand-700" : "text-ink"}`}
                >
                  {copy.packages[id].name}
                  <span className="block text-[11px] font-medium text-slate-600">{priceLabel(id, locale)}</span>
                </th>
              ))}
            </tr>
          </thead>
          {MODULE_GROUPS.map((group) => (
            <tbody key={group.title.en}>
              <tr className="border-b border-slate-200">
                <th colSpan={6} scope="colgroup" className="sticky left-0 bg-white px-4 pb-2 pt-6 text-left text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                  {group.title[locale]}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.code} className="border-b border-slate-100 transition-colors hover:bg-slate-50/70">
                  <th scope="row" className="sticky left-0 z-10 bg-white px-3 py-3 text-left font-normal leading-snug text-slate-700 shadow-[1px_0_0_#f1f5f9] sm:w-auto sm:px-4 sm:shadow-none">
                    <span className="block font-mono text-[11px] font-semibold text-brand-700 sm:mr-3 sm:inline sm:text-xs">{row.code}</span>
                    {row.name[locale]}
                  </th>
                  {row.cells.map((cell, i) => (
                    <td key={PACKAGE_IDS[i]} className={`px-2 py-3 text-center ${PACKAGE_IDS[i] === RECOMMENDED ? "bg-brand-50/60" : ""}`}>
                      <CellBadge value={cell} label={copy.legend[cell]} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <ul className="mt-6 space-y-1.5 text-sm text-slate-500">
        {copy.notes.map((n) => <li key={n}>* {n}</li>)}
      </ul>
    </section>
  );
}
