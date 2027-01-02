"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type RefObject } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Icon } from "@/components/Icon";
import { LineGlyph, MessengerGlyph } from "@/components/ui";
import { CONTACT, LINE_URL, MESSENGER_URL, type IconName } from "@/lib/site";
import type { Locale } from "@/lib/i18n/config";

const COPY: Record<Locale, { bar: string; home: string; close: string; call: string }> = {
  th: { bar: "เมนูหลัก", home: "หน้าแรก", close: "ปิดเมนู", call: "โทรหาเรา" },
  en: { bar: "Main menu", home: "Home", close: "Close menu", call: "Call us" },
  zh: { bar: "主菜单", home: "首页", close: "关闭菜单", call: "致电" },
};

function MenuGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" className={className} aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function TagGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M12.6 3.5H19a1.5 1.5 0 0 1 1.5 1.5v6.4a2 2 0 0 1-.6 1.4l-7 7a2 2 0 0 1-2.8 0l-5.9-5.9a2 2 0 0 1 0-2.8l7-7a2 2 0 0 1 1.4-.6Z" />
      <path d="M16 8h.01" strokeWidth={2.6} />
    </svg>
  );
}

/** Bottom navigation for phones (Material 3 navigation bar pattern): four places and the full menu. */
export function TabBar({
  pathname,
  activeHref,
  menuOpen,
  onMenu,
  onNavigate,
}: {
  pathname: string;
  activeHref: string;
  menuOpen: boolean;
  onMenu: () => void;
  onNavigate: (href: string) => void;
}) {
  const { t, locale } = useLocale();
  const copy = COPY[locale] ?? COPY.th;
  const home = pathname === "/";
  const current = home
    ? { "/#services": "services", "/showcase": "work", "/#pricing": "pricing" }[activeHref] ?? "home"
    : pathname.startsWith("/services") || pathname.startsWith("/guides")
      ? "services"
      : pathname.startsWith("/showcase") || pathname.startsWith("/case-studies")
        ? "work"
        : "";

  const items: { id: string; href: string; label: string; icon: IconName | "tag" }[] = [
    { id: "home", href: "/", label: copy.home, icon: "home" },
    { id: "services", href: home ? "#services" : "/#services", label: t.nav.services, icon: "layers" },
    { id: "work", href: home ? "#showcase" : "/showcase", label: t.nav.showcase, icon: "dashboard" },
    { id: "pricing", href: home ? "#pricing" : "/#pricing", label: t.nav.pricing, icon: "tag" },
  ];

  const cell = "group flex flex-1 flex-col items-center justify-center gap-1 text-xs font-semibold focus:outline-none";
  const pill = (on: boolean) =>
    `flex h-8 w-14 items-center justify-center rounded-full transition-colors duration-200 group-focus-visible:ring-2 group-focus-visible:ring-brand-500 ${on ? "bg-brand-100 text-brand-700" : "text-slate-600 group-active:bg-slate-100"}`;

  return (
    <nav data-testid="tabbar" data-tabbar data-analytics-region="tabbar" aria-label={copy.bar} className="tabbar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white md:hidden">
      <div className="mx-auto flex h-16 max-w-lg px-1">
        {items.map((item) => {
          const on = current === item.id;
          const body = (
            <>
              <span className={pill(on)}>
                {item.icon === "tag" ? <TagGlyph className="size-6" /> : <Icon name={item.icon} className="size-6" />}
              </span>
              <span className={on ? "text-brand-700" : "text-slate-600"}>{item.label}</span>
            </>
          );
          const aria = on ? (home ? "location" : "page") : undefined;
          if (item.id === "home" && home) {
            return (
              <a key={item.id} href="#top" aria-current={aria} className={cell} onClick={() => onNavigate("")}>
                {body}
              </a>
            );
          }
          return item.href.startsWith("#") ? (
            <a key={item.id} href={item.href} aria-current={aria} className={cell}>{body}</a>
          ) : (
            <Link key={item.id} href={item.href} aria-current={aria} className={cell}>{body}</Link>
          );
        })}
        <button type="button" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={onMenu} className={cell}>
          <span className={pill(menuOpen)}><MenuGlyph className="size-6" /></span>
          <span className="text-slate-600">{t.nav.menu}</span>
        </button>
      </div>
    </nav>
  );
}

/** Floating LINE and Messenger buttons. They step aside where the page shows its own contact links. */
export function ChatFab({ pathname, messengerLabel }: { pathname: string; messengerLabel: string }) {
  const { t } = useLocale();
  const [away, setAway] = useState(false);
  const [reading, setReading] = useState(false);

  useEffect(() => {
    const seen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) seen.add(entry.target);
          else seen.delete(entry.target);
        }
        setAway(seen.size > 0);
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    for (const el of document.querySelectorAll("#contact, footer")) observer.observe(el);
    return () => observer.disconnect();
  }, [pathname]);

  // reading down: Messenger tucks behind LINE so less text is covered; scrolling up brings it back
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 12) return;
      setReading(y > last && y > 200);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      data-testid="chat-fab"
      data-analytics-region="chat_fab"
      className={`chat-fab fixed right-4 z-40 flex flex-col items-center gap-3 transition-[opacity,translate,visibility] duration-300 ease-out-quart xl:hidden ${away ? "invisible translate-y-4 opacity-0" : ""}`}
    >
      <a
        href={MESSENGER_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={messengerLabel}
        data-track-event="messenger_click"
        data-track-source="fab"
        data-track-label={messengerLabel}
        className={`inline-flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[#0866FF] to-[#8B3DFF] text-white shadow-[0_10px_24px_-8px_rgba(76,60,255,0.6)] transition-[opacity,translate,scale,visibility] duration-300 ease-out-quart active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60 ${reading ? "invisible translate-y-14 scale-75 opacity-0" : ""}`}
      >
        <MessengerGlyph className="size-6" />
      </a>
      <a
        href={LINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.nav.line}
        data-track-event="line_click"
        data-track-source="fab"
        data-track-label={t.nav.line}
        className="relative inline-flex size-14 items-center justify-center rounded-full bg-[#06C755] text-white shadow-[0_14px_30px_-10px_rgba(4,150,64,0.75)] transition-transform active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#06C755]/50"
      >
        <LineGlyph className="size-8" />
      </a>
    </div>
  );
}

/** Full menu: a sheet from the bottom edge on phones, a side panel on tablets. Native dialog, so focus and Escape are handled. */
export function MenuSheet({
  dialogRef,
  onClose,
  children,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const { t, locale } = useLocale();
  const copy = COPY[locale] ?? COPY.th;
  const drag = useRef<number | null>(null);

  const settle = (close: boolean) => {
    const dialog = dialogRef.current;
    drag.current = null;
    if (!dialog) return;
    dialog.style.transition = "";
    dialog.style.translate = "";
    if (close) dialog.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={t.nav.menu}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      className="menu-sheet xl:hidden"
    >
      <div className="flex max-h-[inherit] flex-col">
        <div
          className="relative flex h-14 shrink-0 touch-none items-center justify-between border-b border-line pl-5 pr-2"
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" || (e.target as Element).closest("button")) return;
            drag.current = e.clientY;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current === null || !dialogRef.current) return;
            dialogRef.current.style.transition = "none";
            dialogRef.current.style.translate = `0 ${Math.max(0, e.clientY - drag.current)}px`;
          }}
          onPointerUp={(e) => drag.current !== null && settle(e.clientY - drag.current > 90)}
          onPointerCancel={() => settle(false)}
        >
          <span aria-hidden className="absolute left-1/2 top-2 h-1 w-9 -translate-x-1/2 rounded-full bg-slate-300 md:hidden" />
          <p className="font-display text-lg font-bold text-ink">{t.nav.menu}</p>
          <button
            type="button"
            aria-label={copy.close}
            onClick={() => dialogRef.current?.close()}
            className="inline-flex size-11 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" className="size-6" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto overscroll-contain px-3 pb-6 pt-2">
          {children}
          <a
            href={CONTACT.phoneHref}
            className="mt-4 flex min-h-12 items-center justify-between gap-3 border-t border-line px-3 pt-4 text-base font-semibold text-ink"
          >
            {copy.call}
            <span className="font-medium text-brand-700">{CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
