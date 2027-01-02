"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { TECH, TECH_GROUPS, GROUP_STYLE, techLogoSrc, type TechGroup, type TechItem } from "@/lib/tech";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { PhoneTabs } from "@/components/PhoneTabs";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/Reveal";

/** On phones the AI group opens first. */
const PHONE_GROUPS = [...TECH_GROUPS].reverse();

export function TechStack() {
  const { t } = useLocale();
  const [picked, setPicked] = useState(0);

  return (
    <section className="relative scroll-mt-20 overflow-hidden bg-[#070d1f] py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.07]" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <span className="beam-x top-[192px] [animation-delay:-3s] [animation-duration:12s]" />
      </div>
      <div className="pointer-events-none absolute -left-32 top-0 size-96 animate-aurora rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 size-80 animate-aurora rounded-full bg-violet-500/15 blur-3xl [animation-delay:-6s]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 size-72 animate-aurora rounded-full bg-emerald-500/10 blur-3xl [animation-delay:-12s]" />

      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-brand-300">{t.tech.kicker}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{t.tech.title}</h2>
          <p className="mt-4 text-lg text-white/70">{t.tech.body}</p>
        </Reveal>

        <Reveal className="mt-12">
          <TechStrip />
        </Reveal>

      </Container>

      <div className="relative mx-auto mt-12 w-full max-w-[1400px] px-5 sm:px-6 lg:px-8">
        <PhoneTabs
          tone="dark"
          label={t.tech.title}
          items={PHONE_GROUPS.map((g) => t.tech.groups[g])}
          active={picked}
          onSelect={setPicked}
          className="mb-5"
        />
        <div data-tech-list className="gap-x-4 gap-y-8 md:grid md:grid-cols-5 lg:grid-cols-9">
          {TECH_GROUPS.map((g, i) => {
            const style = GROUP_STYLE[g];
            const items = TECH.filter((item) => item.group === g);
            return (
              <Reveal key={g} delay={i * 50} className={g === PHONE_GROUPS[picked] ? "" : "hidden md:block"}>
                <div data-tech-group={g} className="group relative h-full p-1">
                  <div className={`mb-3 hidden h-0.5 md:block w-10 bg-gradient-to-r ${style.accent}`} />
                  <p className={`hidden text-[10px] font-bold md:block uppercase tracking-widest ${style.label}`}>
                    {t.tech.groups[g as TechGroup]}
                  </p>
                  <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4 md:block md:space-y-2.5">
                    {items.map((item) => (
                      <li key={item.name} className="flex items-center gap-2.5">
                        <TechLogo item={item} size={18} />
                        <span className="text-[15px] font-medium leading-tight md:text-[13px] text-white/85">{item.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const STRIP_SPEED = 120; // px per second

/**
 * Logo strip that moves by itself and can also be swiped or dragged.
 * The logos are laid out twice; jumping back by one copy when the first has passed makes the loop seamless.
 * Hidden from assistive tech because the grouped list below carries the same names.
 */
function TechStrip() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let hovered = false;
    let touching = false;
    let drag: { x: number; left: number } | null = null;
    let pos = el.scrollLeft;
    let last = 0;
    let frame = 0;

    const half = () => el.scrollWidth / 2;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (!hovered && !touching && !drag && !still.matches) {
        // a swipe or its momentum moved the strip: carry on from where it is
        if (Math.abs(el.scrollLeft - pos) > 2) pos = el.scrollLeft;
        pos = (pos + STRIP_SPEED * dt) % half();
        el.scrollLeft = pos;
      }
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(el);

    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") hovered = true; };
    const leave = () => { hovered = false; };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: el.scrollLeft };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const next = drag.left + drag.x - e.clientX;
      el.scrollLeft = ((next % half()) + half()) % half();
    };
    const up = () => { drag = null; };
    const touchStart = () => { touching = true; };
    const touchEnd = () => { touching = false; };

    const off = new AbortController();
    const on = { signal: off.signal, passive: true };
    el.addEventListener("pointerenter", enter, on);
    el.addEventListener("pointerleave", leave, on);
    el.addEventListener("pointerdown", down, on);
    el.addEventListener("pointermove", move, on);
    el.addEventListener("pointerup", up, on);
    el.addEventListener("pointercancel", up, on);
    el.addEventListener("touchstart", touchStart, on);
    el.addEventListener("touchend", touchEnd, on);
    el.addEventListener("touchcancel", touchEnd, on);
    return () => {
      off.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-tech-strip
      aria-hidden
      tabIndex={-1}
      className="cursor-grab select-none overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
    >
      <div className="flex w-max">
        {[...TECH, ...TECH].map((item, i) => (
          <span key={`${item.name}-${i}`} className="mr-4 inline-flex items-center gap-2.5 whitespace-nowrap px-3 py-2">
            <TechLogo item={item} size={22} />
            <span className="font-display text-sm font-semibold text-white/90">{item.name}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function TechLogo({ item, size }: { item: TechItem; size: number }) {
  return (
    <Image
      src={techLogoSrc(item)}
      alt=""
      width={size}
      height={size}
      className="shrink-0 object-contain"
      unoptimized
      draggable={false}
    />
  );
}
