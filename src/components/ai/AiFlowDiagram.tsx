"use client";

import Image from "next/image";
import { animate, motion, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { AI_MODELS } from "@/lib/factory-erp-ai";

/*
 * ERP modules → AI core → models, joined by SVG connectors with beams of
 * light travelling along them. Pattern direction: Magic UI "Animated Beam"
 * (MIT), re-implemented with plain SVG dash animation.
 *
 * The AI core floats gently and (on pointer devices) can be dragged; it
 * springs back on release. Connector paths are rewritten imperatively from
 * the core's live x/y so they stay attached while it moves, without
 * re-rendering React on every frame.
 */

type Props = {
  sources: readonly string[];
  coreLabel: string;
  activeLabel: string;
  caption: string;
  dragHint?: string;
};

type Box = { x: number; y: number; w: number; h: number };
type Geometry = { core: Box; sources: Box[]; models: Box[]; vertical: boolean; w: number; h: number };

const CYCLE_MS = 2400;
const noopSubscribe = () => () => {};
/** False during SSR and hydration, true afterwards — first client render matches the server HTML. */
const useHydrated = () => useSyncExternalStore(noopSubscribe, () => true, () => false);

function boxWithin(el: HTMLElement, root: HTMLElement): Box {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

function curve(sx: number, sy: number, ex: number, ey: number, vertical: boolean) {
  if (vertical) {
    const my = (sy + ey) / 2;
    return `M${sx},${sy} C${sx},${my} ${ex},${my} ${ex},${ey}`;
  }
  const mx = (sx + ex) / 2;
  return `M${sx},${sy} C${mx},${sy} ${mx},${ey} ${ex},${ey}`;
}

export function AiFlowDiagram({ sources, coreLabel, activeLabel, caption, dragHint }: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const sourceRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const modelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const inPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const outPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const geoRef = useRef<Geometry | null>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const coreX = useMotionValue(0);
  const coreY = useMotionValue(0);
  const inView = useInView(wrapRef, { once: true, amount: 0.25 });
  const hydrated = useHydrated();
  const prefersReduced = useReducedMotion();
  const reduce = hydrated && Boolean(prefersReduced);
  const canDrag = hydrated && !reduce && geo !== null && !geo.vertical;

  /** Rewrite every connector from the measured boxes plus the core's live offset. */
  const redraw = useCallback(() => {
    const g = geoRef.current;
    if (!g) return;
    const dx = coreX.get();
    const dy = coreY.get();
    const c = { x: g.core.x + dx, y: g.core.y + dy, w: g.core.w, h: g.core.h };
    g.sources.forEach((b, i) => {
      const d = g.vertical
        ? curve(b.x + b.w / 2, b.y + b.h, c.x + c.w / 2, c.y, true)
        : curve(b.x + b.w, b.y + b.h / 2, c.x, c.y + c.h / 2, false);
      inPathRefs.current[i * 2]?.setAttribute("d", d);
      inPathRefs.current[i * 2 + 1]?.setAttribute("d", d);
    });
    g.models.forEach((b, i) => {
      const d = g.vertical
        ? curve(c.x + c.w / 2, c.y + c.h, b.x + b.w / 2, b.y, true)
        : curve(c.x + c.w, c.y + c.h / 2, b.x, b.y + b.h / 2, false);
      outPathRefs.current[i * 2]?.setAttribute("d", d);
      outPathRefs.current[i * 2 + 1]?.setAttribute("d", d);
    });
  }, [coreX, coreY]);

  // Measure layout boxes (offset geometry ignores transforms) and re-measure on resize.
  useLayoutEffect(() => {
    const root = wrapRef.current;
    if (!root) return;
    const measure = () => {
      const core = coreRef.current;
      if (!core) return;
      const next: Geometry = {
        core: boxWithin(core, root),
        sources: sourceRefs.current.flatMap((el) => (el ? [boxWithin(el, root)] : [])),
        models: modelRefs.current.flatMap((el) => (el ? [boxWithin(el, root)] : [])),
        vertical: !window.matchMedia("(min-width: 768px)").matches,
        w: root.offsetWidth,
        h: root.offsetHeight,
      };
      geoRef.current = next;
      setGeo(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => observer.disconnect();
  }, [sources.length]);

  // Paths are (re)created when geometry changes; fill them in, then follow the core.
  useLayoutEffect(() => {
    redraw();
    const offX = coreX.on("change", redraw);
    const offY = coreY.on("change", redraw);
    return () => { offX(); offY(); };
  }, [geo, redraw, coreX, coreY]);

  // Gentle idle float, paused while the visitor drags the core.
  useEffect(() => {
    if (!inView || reduce || dragging) return;
    const amp = geo?.vertical ? 6 : 14;
    const ax = animate(coreX, [0, amp, -amp * 0.6, amp * 0.4, 0], { duration: 9, repeat: Infinity, ease: "easeInOut" });
    const ay = animate(coreY, [0, -amp * 0.8, amp * 0.5, -amp * 0.3, 0], { duration: 7, repeat: Infinity, ease: "easeInOut" });
    return () => { ax.stop(); ay.stop(); };
  }, [inView, reduce, dragging, geo?.vertical, coreX, coreY]);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % AI_MODELS.length), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const shown = inView || reduce;
  // The server HTML starts hidden for everyone, so reduced motion must still animate to visible, just instantly.
  const enter = (delay: number, from: { x?: number; y?: number }) => ({
    initial: { opacity: 0, ...from },
    animate: shown ? { opacity: 1, x: 0, y: 0 } : undefined,
    transition: reduce ? { duration: 0 } : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <figure className="w-full">
      <div
        ref={wrapRef}
        className="relative grid gap-y-14 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center md:gap-x-16 lg:gap-x-28"
      >
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-visible"
          width={geo?.w ?? 0}
          height={geo?.h ?? 0}
        >
          {geo?.sources.map((_, i) => (
            <g key={`in-${i}`}>
              <motion.path
                ref={(el: SVGPathElement | null) => { inPathRefs.current[i * 2] = el; }}
                fill="none"
                stroke="#cbd5e1"
                strokeWidth={1.5}
                initial={reduce ? false : { pathLength: 0 }}
                animate={shown ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.8, delay: 0.35 + i * 0.08, ease: "easeOut" }}
              />
              <path
                ref={(el) => { inPathRefs.current[i * 2 + 1] = el; }}
                pathLength={1}
                fill="none"
                className={shown && !reduce ? "beam-flow beam-in" : "hidden"}
                style={{ animationDelay: `${1.1 + i * 0.3}s` }}
              />
            </g>
          ))}
          {geo?.models.map((_, i) => (
            <g key={`out-${i}`}>
              <motion.path
                ref={(el: SVGPathElement | null) => { outPathRefs.current[i * 2] = el; }}
                fill="none"
                stroke={i === active && !reduce ? "#fdba74" : "#cbd5e1"}
                strokeWidth={1.5}
                initial={reduce ? false : { pathLength: 0 }}
                animate={shown ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.8, delay: 0.8 + i * 0.08, ease: "easeOut" }}
              />
              <path
                ref={(el) => { outPathRefs.current[i * 2 + 1] = el; }}
                pathLength={1}
                fill="none"
                className={shown && !reduce ? `beam-flow ${i === active ? "beam-out-active" : "beam-out"}` : "hidden"}
                style={{ animationDelay: `${1.6 + i * 0.25}s` }}
              />
            </g>
          ))}
        </svg>

        {/* ERP sources: plain labels, the dot is where the connector attaches */}
        <ul className="relative z-10 grid grid-cols-4 gap-x-1 md:grid-cols-1 md:gap-y-7">
          {sources.map((source, i) => (
            <motion.li key={source} {...enter(0.1 + i * 0.08, { x: -18 })} className="flex flex-col items-center gap-2 md:flex-row md:justify-end md:gap-4">
              <span className="flex flex-col items-center gap-0.5 md:flex-row md:items-baseline md:gap-2.5">
                <span aria-hidden className="font-mono text-[11px] text-slate-500 md:text-xs">{String(i + 1).padStart(2, "0")}</span>
                <span className="whitespace-nowrap text-sm font-semibold text-ink md:text-lg">{source}</span>
              </span>
              <span
                ref={(el) => { sourceRefs.current[i] = el; }}
                aria-hidden
                className="size-2.5 shrink-0 rounded-full border-2 border-brand-500 bg-white"
              />
            </motion.li>
          ))}
        </ul>

        {/* AI core: floats, and can be dragged on pointer devices */}
        <motion.div {...enter(0.45, { y: 12 })} className="relative z-20 mx-auto">
          <motion.div
            ref={coreRef}
            style={{ x: coreX, y: coreY, touchAction: canDrag ? "none" : "auto" }}
            drag={canDrag}
            dragSnapToOrigin
            dragElastic={0.35}
            dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
            onDragStart={() => setDragging(true)}
            onDragEnd={() => window.setTimeout(() => setDragging(false), 900)}
            whileHover={canDrag ? { scale: 1.05 } : undefined}
            whileDrag={{ scale: 1.1 }}
            title={canDrag ? dragHint : undefined}
            className={`relative grid size-28 place-items-center md:size-32 ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`}
          >
            {!reduce && <span aria-hidden className="core-ping absolute inset-0 rounded-full bg-brand-400/40" />}
            <span aria-hidden className="core-spin absolute -inset-[5px] rounded-full bg-[conic-gradient(from_0deg,#1d5bd8,#60a5fa,#f97316,#1d5bd8)]" />
            <span aria-hidden className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 shadow-[0_18px_40px_-12px_rgba(29,91,216,0.65)]" />
            <span className="relative select-none px-3 text-center text-white">
              <span aria-hidden className="block text-3xl font-bold leading-none md:text-4xl">AI</span>
              <span className="mt-1 block text-[11px] font-semibold leading-tight opacity-90 md:text-xs">{coreLabel}</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Models: logo + name, no card chrome */}
        <ul className="relative z-10 grid grid-cols-3 gap-x-3 md:grid-cols-1 md:gap-y-8">
          {AI_MODELS.map((model, i) => {
            const on = i === active && !reduce;
            return (
              <motion.li key={model.name} {...enter(0.7 + i * 0.1, { x: 18 })} className="flex flex-col items-center gap-2 text-center md:flex-row md:gap-4 md:text-left">
                <span
                  ref={(el) => { modelRefs.current[i] = el; }}
                  aria-hidden
                  className={`size-2.5 shrink-0 rounded-full border-2 bg-white transition-colors duration-500 ${on ? "border-orange-500" : "border-slate-300"}`}
                />
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-full transition-shadow duration-500 ${model.dark ? "bg-slate-900" : "bg-white shadow-[0_2px_10px_rgba(15,23,42,0.10)]"} ${on ? "shadow-[0_0_0_4px_rgba(249,115,22,0.18),0_10px_24px_-8px_rgba(249,115,22,0.55)]" : ""}`}
                >
                  <Image src={model.logo} alt="" width={26} height={26} unoptimized className="object-contain" />
                </span>
                <span className="min-w-0">
                  <span className={`block font-bold leading-tight transition-colors duration-500 md:text-lg ${on ? "text-orange-600" : "text-ink"}`}>{model.name}</span>
                  <span className="block text-xs text-slate-500 md:text-sm">{model.vendor}</span>
                  <span
                    aria-hidden={!on}
                    className={`mt-0.5 hidden items-center gap-1.5 text-xs font-medium text-orange-600 transition-opacity duration-500 md:flex ${on ? "opacity-100" : "opacity-0"}`}
                  >
                    <span className="size-1.5 animate-pulse rounded-full bg-orange-500" />{activeLabel}
                  </span>
                </span>
              </motion.li>
            );
          })}
        </ul>
      </div>
      <figcaption className="mt-8 text-center text-xs text-slate-500">
        {caption}
        {canDrag && dragHint ? <span className="hidden md:inline"> · {dragHint}</span> : null}
      </figcaption>
    </figure>
  );
}
