"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";

/*
 * Meta Pixel behind an explicit PDPA consent choice.
 *
 * - Nothing renders unless NEXT_PUBLIC_META_PIXEL_ID is set.
 * - The pixel script loads only after the visitor taps "Accept"; "Decline"
 *   is remembered and nothing is sent to Meta.
 * - Page views follow client-side navigation, and the site's existing
 *   conversion events (lcs:conversion) map to standard Meta events.
 */

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
const STORAGE_KEY = "lcs-ads-consent";
const CHANGE_EVENT = "lcs:consent-change";

type Consent = "granted" | "denied" | null;
type Fbq = ((...args: unknown[]) => void) & { callMethod?: unknown; queue?: unknown[] };

const COPY = {
  th: {
    text: "เราใช้คุกกี้ของ Meta (Facebook) เพื่อวัดผลโฆษณาและแสดงโฆษณาที่เกี่ยวข้อง เลือกได้ว่าจะยินยอมหรือไม่ เว็บไซต์ใช้งานได้ตามปกติทั้งสองแบบ",
    accept: "ยอมรับ",
    decline: "ไม่ยอมรับ",
    label: "การตั้งค่าคุกกี้",
  },
  en: {
    text: "We use Meta (Facebook) cookies to measure ads and show relevant advertising. You can accept or decline; the site works the same either way.",
    accept: "Accept",
    decline: "Decline",
    label: "Cookie preferences",
  },
  zh: {
    text: "我们使用 Meta（Facebook）Cookie 来衡量广告效果并展示相关广告。您可以选择接受或拒绝，两种情况下网站都可正常使用。",
    accept: "接受",
    decline: "拒绝",
    label: "Cookie 设置",
  },
} as const;

const META_EVENTS: Record<string, string> = {
  line_click: "Contact",
  messenger_click: "Contact",
  work_open: "ViewContent",
  pricing_view: "ViewContent",
};

function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function fbq(...args: unknown[]) {
  const f = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof f === "function") f(...args);
}

export function MetaPixelConsent() {
  const { locale } = useLocale();
  const pathname = usePathname();
  // undefined on the server / during hydration, then the stored choice.
  const consent = useSyncExternalStore<Consent | undefined>(subscribe, readConsent, () => undefined);
  const lastPath = useRef<string | null>(null);

  const choose = useCallback((value: "granted" | "denied") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Storage blocked: the choice still applies for this page view.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  // PageView on client-side navigation (the first one is sent by the init snippet).
  useEffect(() => {
    if (consent !== "granted") return;
    if (lastPath.current !== null && lastPath.current !== pathname) fbq("track", "PageView");
    lastPath.current = pathname;
  }, [consent, pathname]);

  // Forward the site's own conversion events.
  useEffect(() => {
    if (consent !== "granted") return;
    const onConversion = (event: Event) => {
      const detail = (event as CustomEvent<{ event: string; properties?: Record<string, unknown> }>).detail;
      const name = META_EVENTS[detail?.event ?? ""];
      if (name) fbq("track", name, { content_name: detail.properties?.label ?? detail.properties?.source ?? detail.event });
    };
    window.addEventListener("lcs:conversion", onConversion);
    return () => window.removeEventListener("lcs:conversion", onConversion);
  }, [consent]);

  if (!PIXEL_ID || consent === undefined) return null;

  if (consent === "granted") {
    return (
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',${JSON.stringify(PIXEL_ID)});fbq('track','PageView');`}
      </Script>
    );
  }

  if (consent === "denied") return null;

  const copy = COPY[locale];
  return (
    <div
      role="region"
      aria-label={copy.label}
      data-testid="consent-banner"
      className="fixed inset-x-3 bottom-[calc(var(--tabbar-h)+0.75rem)] z-[60] mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.45)] backdrop-blur sm:inset-x-6 sm:bottom-6 sm:flex sm:items-center sm:gap-5 sm:p-5"
    >
      <p className="text-sm leading-relaxed text-slate-600">{copy.text}</p>
      <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
        <button
          type="button"
          onClick={() => choose("denied")}
          className="min-h-11 flex-1 rounded-full border border-slate-300 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 sm:flex-none"
        >
          {copy.decline}
        </button>
        <button
          type="button"
          onClick={() => choose("granted")}
          className="min-h-11 flex-1 rounded-full bg-brand-700 px-5 text-sm font-semibold text-white transition hover:bg-brand-800 sm:flex-none"
        >
          {copy.accept}
        </button>
      </div>
    </div>
  );
}
