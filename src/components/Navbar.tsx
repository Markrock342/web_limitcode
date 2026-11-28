"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { isPromoActive, LINE_URL } from "@/lib/site";
import { FACTORY_ERP_AI_PATH, factoryErpAiCopy } from "@/lib/factory-erp-ai";
import { LineButton } from "./ui";
import { BrandWordmark, Logo } from "./Logo";

/** Desktop horizontal nav needs ~1280px; below that use the menu button. */
const DESKTOP_NAV = "(min-width: 1280px)";

export function Navbar() {
  const { t, locale } = useLocale();
  const aiCopy = factoryErpAiCopy[locale];
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const currentHref = pathname === "/" ? activeHref : pathname;
  const progressRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const promo = isPromoActive();

  const nav = useMemo<{ href: string; label: string; sectionId?: string; isNew?: boolean }[]>(() => [
    { href: FACTORY_ERP_AI_PATH, label: aiCopy.navLabel, isNew: true },
    { href: "/#services", sectionId: "services", label: t.nav.services },
    { href: "/#pricing", sectionId: "pricing", label: t.nav.pricing },
    { href: "/#why", sectionId: "why", label: t.nav.why },
    { href: "/#process", sectionId: "process", label: t.nav.process },
    { href: "/#clients", sectionId: "clients", label: t.nav.clients },
    { href: "/#news", sectionId: "news", label: t.nav.news },
    { href: "/showcase", label: t.nav.showcase },
    { href: "/company-profile", label: t.nav.profile },
    { href: "/contact", label: t.nav.contact },
  ], [t.nav, aiCopy.navLabel]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 8);
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = nav.filter((item): item is typeof item & { sectionId: string } => Boolean(item.sectionId));
    let raf = 0;
    const updateActiveSection = () => {
      raf = 0;
      const current = sections
        .map((item) => ({ item, top: document.getElementById(item.sectionId)?.getBoundingClientRect().top ?? Infinity }))
        .filter(({ top }) => top <= (headerRef.current?.offsetHeight ?? 64) + 32)
        .sort((a, b) => b.top - a.top)[0]?.item;
      setActiveHref(current?.href ?? "");
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateActiveSection);
    };

    raf = requestAnimationFrame(updateActiveSection);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname, nav]);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_NAV);
    const close = () => {
      if (mq.matches) setOpen(false);
    };
    close();
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        data-analytics-region="navbar"
        className={`fixed inset-x-0 top-0 z-50 transition-all ${
          scrolled
            ? "border-b border-line bg-white/80 shadow-[0_1px_0_rgba(16,24,40,0.02),0_8px_24px_-16px_rgba(16,24,40,0.18)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div
          ref={progressRef}
          aria-hidden
          className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-brand-600 via-brand-400 to-sky-400"
          style={{ transform: "scaleX(0)" }}
        />
        {promo && (
          <a
            href={LINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-track-event="line_click"
            data-track-source="promo_bar"
            data-track-label={t.promo.short}
            className="group flex h-9 items-center justify-center gap-2.5 bg-ink px-4 text-xs text-white sm:text-sm"
          >
            <span className="hidden shrink-0 rounded-full bg-accent-500 px-2 py-0.5 text-[11px] font-bold text-ink sm:inline">
              {t.promo.label}
            </span>
            <span className="truncate font-medium sm:hidden">{t.promo.short}</span>
            <span className="hidden truncate font-medium sm:inline">{t.promo.full}</span>
            <span className="shrink-0 font-semibold text-[#5ff0a0] underline-offset-4 group-hover:underline">
              {t.promo.cta} →
            </span>
          </a>
        )}
        <nav className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="relative z-20 flex shrink-0 items-center gap-2 sm:gap-2.5" onClick={() => setOpen(false)}>
            <Logo className="size-8 sm:size-9" />
            <BrandWordmark className="hidden text-[13px] min-[400px]:inline sm:text-[15px]" />
          </Link>

          <div className="hidden min-w-0 flex-1 justify-center xl:flex">
            <div className="flex items-center gap-0.5">
              {nav.map((item) => {
                const active = currentHref === item.href;
                const inPage = pathname === "/" && item.sectionId;
                const NavigationLink = inPage ? "a" : Link;
                return (
                  <NavigationLink
                    key={item.href}
                    href={inPage ? `#${item.sectionId}` : item.href}
                    aria-current={active ? "location" : undefined}
                    onClick={() => setActiveHref(item.href)}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] transition-colors ${
                      active
                        ? "bg-brand-50 font-medium text-brand-700"
                        : item.isNew
                          ? "font-semibold text-brand-700 hover:bg-brand-50"
                          : "font-medium text-slate-600 hover:bg-slate-100 hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {item.isNew && (
                      <span className="rounded-full bg-orange-500 px-1.5 py-px text-[10px] font-bold leading-4 text-white">{aiCopy.newBadge}</span>
                    )}
                  </NavigationLink>
                );
              })}
            </div>
          </div>

          <div className="relative z-20 ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher size="compact" />
            <LineButton iconOnly className="xl:hidden" trackingSource="navbar">
              {t.nav.line}
            </LineButton>
            <span className="hidden xl:inline-flex">
              <LineButton size="sm" trackingSource="navbar">
                {t.nav.line}
              </LineButton>
            </span>
            <button
              type="button"
              aria-label={t.nav.menu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 xl:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="size-5">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {open && (
          <div className="border-t border-slate-200/70 bg-white xl:hidden">
            <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-5 py-4 sm:px-6">
              {nav.map((item) => {
                const active = currentHref === item.href;
                const inPage = pathname === "/" && item.sectionId;
                const NavigationLink = inPage ? "a" : Link;
                return (
                  <NavigationLink
                    key={item.href}
                    href={inPage ? `#${item.sectionId}` : item.href}
                    aria-current={active ? "location" : undefined}
                    onClick={() => {
                      setActiveHref(item.href);
                      setOpen(false);
                    }}
                    className={`flex items-center gap-2 rounded-xl px-3 py-3 text-base font-medium transition-colors ${
                      active || item.isNew ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                    }`}
                  >
                    {item.label}
                    {item.isNew && (
                      <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs font-bold text-white">{aiCopy.newBadge}</span>
                    )}
                  </NavigationLink>
                );
              })}
              <LineButton className="mt-2 w-full" trackingSource="navbar-menu">
                {t.nav.line}
              </LineButton>
            </div>
          </div>
        )}
      </header>
      <div aria-hidden className={`${promo ? "h-25" : "h-16"} shrink-0`} />
    </>
  );
}
