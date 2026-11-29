"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { isPromoActive, LINE_URL } from "@/lib/site";
import { navCopy, navItems, sectionIdOf, type NavItem, type NavLink } from "@/lib/nav-menu";
import { LineButton, MessengerButton } from "./ui";
import { BrandWordmark, Logo } from "./Logo";

/** Desktop horizontal nav needs ~1280px; below that use the menu button. */
const DESKTOP_NAV = "(min-width: 1280px)";

function NewBadge({ children, large = false }: { children: React.ReactNode; large?: boolean }) {
  return (
    <span className={`rounded-full bg-orange-500 font-bold text-white ${large ? "px-2 py-0.5 text-xs" : "px-1.5 py-px text-[10px] leading-4"}`}>
      {children}
    </span>
  );
}

/** Link that becomes an in-page anchor on the homepage so the hash never doubles up. */
function SmartLink({
  link,
  pathname,
  className,
  onNavigate,
  children,
  ariaCurrent,
}: {
  link: NavLink;
  pathname: string;
  className: string;
  onNavigate: () => void;
  children: React.ReactNode;
  ariaCurrent?: "location";
}) {
  const section = sectionIdOf(link.href);
  if (pathname === "/" && section) {
    return <a href={`#${section}`} className={className} onClick={onNavigate} aria-current={ariaCurrent}>{children}</a>;
  }
  return <Link href={link.href} className={className} onClick={onNavigate} aria-current={ariaCurrent}>{children}</Link>;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z" clipRule="evenodd" />
    </svg>
  );
}

/** Desktop dropdown: opens on hover or click, closes on Escape, outside click or navigation. */
function NavDropdown({
  item,
  active,
  pathname,
  newBadge,
  isActiveLink,
  onNavigate,
}: {
  item: NavItem & { children: NavLink[] };
  active: boolean;
  pathname: string;
  newBadge: string;
  isActiveLink: (href: string) => boolean;
  onNavigate: (href: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen((v) => {
      if (!v) hoverOpenedAt.current = Date.now();
      return true;
    });
  };
  /** A click right after hover-open keeps the menu open instead of toggling it shut. */
  const toggle = () => {
    const justHovered = Date.now() - hoverOpenedAt.current < 600;
    setOpen((v) => (v && justHovered ? true : !v));
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={show}
      onMouseLeave={hide}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={toggle}
        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors ${
          active || open ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100 hover:text-ink"
        }`}
      >
        {item.label}
        <Chevron open={open} />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-3"
      >
        <ul className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)]">
          {item.children.map((child) => (
            <li key={child.href}>
              <SmartLink
                link={child}
                pathname={pathname}
                ariaCurrent={isActiveLink(child.href) ? "location" : undefined}
                onNavigate={() => {
                  setOpen(false);
                  onNavigate(child.href);
                }}
                className={`flex flex-col rounded-xl px-3.5 py-2.5 transition-colors hover:bg-slate-50 focus:bg-slate-50 focus:outline-none ${
                  isActiveLink(child.href) ? "bg-brand-50/70" : ""
                }`}
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                  {child.label}
                  {child.isNew && <NewBadge>{newBadge}</NewBadge>}
                </span>
                {child.desc && <span className="mt-0.5 text-xs leading-relaxed text-slate-500">{child.desc}</span>}
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Navbar() {
  const { t, locale } = useLocale();
  const copy = navCopy(locale);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("");
  const progressRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const promo = isPromoActive();

  const nav = useMemo(() => navItems(locale), [locale]);
  /** Every in-page section reachable from the menu, for scroll-spy. */
  const sections = useMemo(() => {
    const hrefs = nav.flatMap((item) => [item.href, ...(item.children?.map((c) => c.href) ?? [])]);
    return [...new Set(hrefs)].flatMap((href) => {
      const id = sectionIdOf(href);
      return id ? [{ href, id }] : [];
    });
  }, [nav]);

  const isActiveLink = (href: string) => (pathname === "/" ? activeHref === href : pathname === href);
  const isActiveItem = (item: NavItem) =>
    item.children ? item.children.some((c) => isActiveLink(c.href)) : isActiveLink(item.href);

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
    let raf = 0;
    const updateActiveSection = () => {
      raf = 0;
      const current = sections
        .map((s) => ({ s, top: document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity }))
        .filter(({ top }) => top <= (headerRef.current?.offsetHeight ?? 64) + 32)
        .sort((a, b) => b.top - a.top)[0]?.s;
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
  }, [pathname, sections]);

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
          <Link href="/" aria-label="LIMIT CODE STUDIO" className="relative z-20 flex shrink-0 items-center gap-2 sm:gap-2.5" onClick={() => setOpen(false)}>
            <Logo className="size-8 sm:size-9" />
            <BrandWordmark className="hidden text-[13px] min-[400px]:inline sm:text-[15px]" />
          </Link>

          <div className="hidden min-w-0 flex-1 justify-center xl:flex">
            <ul data-testid="nav-desktop" className="flex items-center gap-0.5">
              {nav.map((item) => (
                <li key={item.label}>
                  {item.children ? (
                    <NavDropdown
                      item={item as NavItem & { children: NavLink[] }}
                      active={isActiveItem(item)}
                      pathname={pathname}
                      newBadge={copy.newBadge}
                      isActiveLink={isActiveLink}
                      onNavigate={setActiveHref}
                    />
                  ) : (
                    <SmartLink
                      link={item}
                      pathname={pathname}
                      ariaCurrent={isActiveItem(item) ? "location" : undefined}
                      onNavigate={() => setActiveHref(item.href)}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                        isActiveItem(item)
                          ? "bg-brand-50 font-medium text-brand-700"
                          : item.isNew
                            ? "font-semibold text-brand-700 hover:bg-brand-50"
                            : "font-medium text-slate-600 hover:bg-slate-100 hover:text-ink"
                      }`}
                    >
                      {item.label}
                      {item.isNew && <NewBadge>{copy.newBadge}</NewBadge>}
                    </SmartLink>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-20 ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <LanguageSwitcher size="compact" />
            <MessengerButton iconOnly trackingSource="navbar">{copy.messenger}</MessengerButton>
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
          <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200/70 bg-white xl:hidden">
            <div data-testid="nav-mobile" className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-5 py-4 sm:px-6">
              {nav.map((item) =>
                item.children ? (
                  <div key={item.label} className="mt-2 first:mt-0">
                    <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">{item.label}</p>
                    {item.children.map((child) => (
                      <SmartLink
                        key={child.href}
                        link={child}
                        pathname={pathname}
                        ariaCurrent={isActiveLink(child.href) ? "location" : undefined}
                        onNavigate={() => {
                          setActiveHref(child.href);
                          setOpen(false);
                        }}
                        className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                          isActiveLink(child.href) ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                        }`}
                      >
                        {child.label}
                        {child.isNew && <NewBadge large>{copy.newBadge}</NewBadge>}
                      </SmartLink>
                    ))}
                  </div>
                ) : (
                  <SmartLink
                    key={item.label}
                    link={item}
                    pathname={pathname}
                    ariaCurrent={isActiveItem(item) ? "location" : undefined}
                    onNavigate={() => {
                      setActiveHref(item.href);
                      setOpen(false);
                    }}
                    className={`flex items-center gap-2 rounded-xl px-3 py-3 text-base font-medium transition-colors ${
                      isActiveItem(item) || item.isNew ? "bg-brand-50 text-brand-700" : "text-slate-700 hover:bg-brand-50 hover:text-brand-700"
                    }`}
                  >
                    {item.label}
                    {item.isNew && <NewBadge large>{copy.newBadge}</NewBadge>}
                  </SmartLink>
                ),
              )}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <LineButton className="w-full" trackingSource="navbar-menu">
                  {t.nav.line}
                </LineButton>
                <MessengerButton className="w-full" trackingSource="navbar-menu">{copy.messenger}</MessengerButton>
              </div>
            </div>
          </div>
        )}
      </header>
      <div aria-hidden className={`${promo ? "h-25" : "h-16"} shrink-0`} />
    </>
  );
}
