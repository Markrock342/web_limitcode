"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CLIENT_WORK, SYSTEM_DEMOS, type Demo } from "@/lib/demos";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { Locale } from "@/lib/i18n/config";
import { Icon } from "@/components/Icon";

type Kind = "live" | "erp";

/** Interleave live client sites with the real ERP demos so both stay in view as the ring turns. */
const RING: { slug: string; kind: Kind }[] = [
  { slug: "erp-ai", kind: "erp" },
  { slug: "sirikanchana", kind: "live" },
  { slug: "erp-ai-auto-parts", kind: "erp" },
  { slug: "nursego", kind: "live" },
  { slug: "restaurant-pos-erp", kind: "erp" },
  { slug: "horasard", kind: "live" },
  { slug: "sombattour", kind: "live" },
  { slug: "asia-extra", kind: "live" },
];

const ALL = [...SYSTEM_DEMOS, ...CLIENT_WORK];
const SCREENS = RING.map(({ slug, kind }) => ({ demo: ALL.find((d) => d.slug === slug), kind })).filter(
  (s): s is { demo: Demo; kind: Kind } => Boolean(s.demo?.preview && s.demo.liveUrl),
);

const STEP = 360 / SCREENS.length;
/** Horizontal travel in px after which a press is a drag, not a click. */
const DRAG_SLOP = 6;

const COPY: Record<Locale, { hint: string; prev: string; next: string; live: string; erp: string; openLive: string; openErp: string; label: string }> = {
  th: { hint: "ลากเพื่อหมุนดูงาน", prev: "งานก่อนหน้า", next: "งานถัดไป", live: "ใช้งานจริง", erp: "เดโม ERP ลองได้จริง", openLive: "เปิดเว็บไซต์", openErp: "ลองเดโม", label: "ระบบที่ใช้งานจริงและเดโม ERP หมุนดูได้ 3 มิติ" },
  en: { hint: "Drag to turn", prev: "Previous", next: "Next", live: "Live client site", erp: "Working ERP demo", openLive: "Visit site", openErp: "Try the demo", label: "Live client sites and working ERP demos in a 3D ring" },
  zh: { hint: "拖动旋转查看", prev: "上一个", next: "下一个", live: "已上线项目", erp: "可试用的 ERP 演示", openLive: "访问网站", openErp: "试用演示", label: "已上线项目与 ERP 演示 3D 展示" },
};

const demoHref = (d: Demo) => d.liveUrl ?? `/demo/${d.slug}`;

/** Drag (mouse / touch / keyboard) a ring of real ERP demo screens around a vertical axis. */
export function ErpRing3D() {
  const { locale } = useLocale();
  const copy = COPY[locale] ?? COPY.th;

  const ringRef = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const velocity = useRef(0);
  const drag = useRef<{ x: number; last: number; t: number; moved: number } | null>(null);
  const raf = useRef(0);
  const reduced = useRef(false);
  const [front, setFront] = useState(0);

  const paint = useCallback(() => {
    const ring = ringRef.current;
    if (ring) {
      ring.style.setProperty("--ring-angle", `${angle.current}deg`);
      // facing: 1 at the front, 0 edge-on, below 0 behind — drives shade and blur per screen
      for (let i = 0; i < ring.children.length; i++) {
        const facing = Math.cos(((i * STEP + angle.current) * Math.PI) / 180);
        (ring.children[i] as HTMLElement).style.setProperty("--facing", facing.toFixed(3));
      }
    }
    const idx = ((Math.round(-angle.current / STEP) % SCREENS.length) + SCREENS.length) % SCREENS.length;
    setFront((prev) => (prev === idx ? prev : idx));
  }, []);

  /** glide to `to` (or the nearest screen), carrying any fling velocity first */
  const settle = useCallback(
    (to?: number) => {
      cancelAnimationFrame(raf.current);
      const tick = () => {
        if (to === undefined && !reduced.current && Math.abs(velocity.current) > 0.05) {
          angle.current += velocity.current;
          velocity.current *= 0.94;
          paint();
          raf.current = requestAnimationFrame(tick);
          return;
        }
        const target = to ?? Math.round(angle.current / STEP) * STEP;
        const diff = target - angle.current;
        if (reduced.current || Math.abs(diff) < 0.05) {
          angle.current = target;
          paint();
          return;
        }
        angle.current += diff * 0.14;
        paint();
        raf.current = requestAnimationFrame(tick);
      };
      raf.current = requestAnimationFrame(tick);
    },
    [paint],
  );

  /** dir 1 brings the next screen to the front */
  const turn = useCallback(
    (dir: 1 | -1) => {
      velocity.current = 0;
      settle(Math.round(angle.current / STEP) * STEP - dir * STEP);
    },
    [settle],
  );

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    paint();
    return () => cancelAnimationFrame(raf.current);
  }, [paint]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    cancelAnimationFrame(raf.current);
    velocity.current = 0;
    drag.current = { x: e.clientX, last: e.clientX, t: performance.now(), moved: 0 };
  };

  /**
   * Keep following the pointer outside the stage. Runs when a press turns into a drag or leaves the stage,
   * never on pointerdown: a captured pointer sends its click to the stage instead of the link under it.
   */
  const capture = (e: React.PointerEvent<HTMLDivElement>) => {
    if (drag.current && !e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.last;
    const now = performance.now();
    const width = e.currentTarget.clientWidth || 800;
    const delta = (dx / width) * 220;
    angle.current += delta;
    velocity.current = (delta / Math.max(now - d.t, 8)) * 16;
    d.moved += Math.abs(dx);
    if (d.moved > DRAG_SLOP) capture(e);
    d.last = e.clientX;
    d.t = now;
    paint();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    // a drag is not a click: keep the screen links from firing after a turn
    if (d.moved > DRAG_SLOP) {
      const swallow = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      window.addEventListener("click", swallow, { capture: true, once: true });
      setTimeout(() => window.removeEventListener("click", swallow, { capture: true }), 0);
    }
    settle();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      turn(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      turn(1);
    }
  };

  const current = SCREENS[front];
  const currentHref = current ? demoHref(current.demo) : "#";

  return (
    <div className="erp-ring-wrap">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={copy.label}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerLeave={capture}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="erp-ring-stage"
      >
        <div ref={ringRef} className="erp-ring" style={{ "--ring-count": SCREENS.length } as React.CSSProperties}>
          {SCREENS.map(({ demo, kind }, i) => {
            const isFront = i === front;
            const href = demoHref(demo);
            const external = href.startsWith("http");
            return (
              <a
                key={demo.slug}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                tabIndex={isFront ? 0 : -1}
                aria-hidden={!isFront}
                draggable={false}
                data-track-event="work_open"
                data-track-source="hero_ring"
                data-track-item={demo.slug}
                data-track-kind={kind === "live" ? "live" : "demo"}
                className="erp-screen"
                data-front={isFront || undefined}
                style={{ "--i": i, "--step": `${STEP}deg` } as React.CSSProperties}
              >
                <span aria-hidden className="erp-screen-bar" data-kind={kind}>
                  <i />
                  <i />
                  <i />
                  <b>{new URL(href, "https://www.limitcodestudio.com").host}{href.startsWith("/") ? href.replace(/\/$/, "") : ""}</b>
                </span>
                <span className="erp-screen-shot">
                  <Image
                    src={demo.preview!}
                    alt={isFront ? demo.name : ""}
                    fill
                    draggable={false}
                    sizes="(max-width:640px) 78vw, 560px"
                    className="object-cover object-top"
                    priority={i < 3}
                  />
                </span>
              </a>
            );
          })}
        </div>
        <div aria-hidden className="erp-ring-floor" />
      </div>

      <div className="relative mx-auto mt-4 flex max-w-3xl items-center justify-between gap-4 px-1">
        <button type="button" onClick={() => turn(-1)} aria-label={copy.prev} className="erp-ring-btn">
          <Icon name="arrow" className="size-5 rotate-180" />
        </button>

        <div className="min-w-0 text-center" aria-live="polite">
          <p
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${current?.kind === "live" ? "text-emerald-700" : "text-brand-700"}`}
          >
            <span aria-hidden className={`size-1.5 rounded-full ${current?.kind === "live" ? "bg-emerald-500" : "bg-brand-500"}`} />
            {current?.kind === "live" ? copy.live : copy.erp}
          </p>
          <p className="mt-1 truncate font-display text-lg font-bold text-ink sm:text-xl">{current?.demo.name}</p>
          <p className="mt-0.5 truncate text-sm text-slate-600">{current?.demo.tagline}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <a
              href={currentHref}
              {...(currentHref.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              data-track-event="work_open"
              data-track-source="hero_ring_caption"
              data-track-item={current?.demo.slug}
              className="inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
            >
              {current?.kind === "live" ? copy.openLive : copy.openErp}
              <Icon name="arrow" className="size-3.5 -rotate-45" />
            </a>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12m0-1.5a1.5 1.5 0 0 1 3 0V12m0-.5a1.5 1.5 0 0 1 3 0V13m0-.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-1.2a6 6 0 0 1-4.8-2.4L5 15.5a1.6 1.6 0 0 1 2.4-2.1L8 14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {copy.hint}
            </span>
          </div>
        </div>

        <button type="button" onClick={() => turn(1)} aria-label={copy.next} className="erp-ring-btn">
          <Icon name="arrow" className="size-5" />
        </button>
      </div>
    </div>
  );
}
