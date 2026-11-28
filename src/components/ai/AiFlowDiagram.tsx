"use client";

import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { AI_MODELS } from "@/lib/factory-erp-ai";

/*
 * ERP modules → AI core → model cards, joined by beams of light that travel
 * along each connector. Pattern direction: Magic UI "Animated Beam" (MIT),
 * re-implemented here with plain SVG dash animation.
 *
 * Connectors are measured from the real node boxes (offset geometry, so the
 * entrance transforms never skew them) and re-measured on resize. Below the
 * md breakpoint the diagram stacks vertically and the beams run top → bottom.
 */

type Props = {
  sources: readonly string[];
  coreLabel: string;
  activeLabel: string;
  caption: string;
  compact?: boolean;
};

type Box = { x: number; y: number; w: number; h: number };
type Paths = { inputs: string[]; outputs: string[]; w: number; h: number };

const CYCLE_MS = 2400;

const noopSubscribe = () => () => {};
/** False during SSR and hydration, true afterwards — keeps the first client render identical to the server HTML. */
function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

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

export function AiFlowDiagram({ sources, coreLabel, activeLabel, caption, compact = false }: Props) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const coreRef = useRef<HTMLDivElement | null>(null);
  const sourceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const modelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [paths, setPaths] = useState<Paths>({ inputs: [], outputs: [], w: 0, h: 0 });
  const [active, setActive] = useState(0);
  const inView = useInView(wrapRef, { once: true, amount: 0.25 });
  const prefersReduced = useReducedMotion();
  const hydrated = useHydrated();
  const reduce = hydrated && Boolean(prefersReduced);

  useLayoutEffect(() => {
    const root = wrapRef.current;
    if (!root) return;
    const measure = () => {
      const core = coreRef.current;
      if (!core) return;
      const vertical = !window.matchMedia("(min-width: 768px)").matches;
      const c = boxWithin(core, root);
      const inputs = sourceRefs.current.flatMap((el) => {
        if (!el) return [];
        const b = boxWithin(el, root);
        return vertical
          ? [curve(b.x + b.w / 2, b.y + b.h, c.x + c.w / 2, c.y, true)]
          : [curve(b.x + b.w, b.y + b.h / 2, c.x, c.y + c.h / 2, false)];
      });
      const outputs = modelRefs.current.flatMap((el) => {
        if (!el) return [];
        const b = boxWithin(el, root);
        return vertical
          ? [curve(c.x + c.w / 2, c.y + c.h, b.x + b.w / 2, b.y, true)]
          : [curve(c.x + c.w, c.y + c.h / 2, b.x, b.y + b.h / 2, false)];
      });
      setPaths({ inputs, outputs, w: root.offsetWidth, h: root.offsetHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => observer.disconnect();
  }, [sources.length]);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % AI_MODELS.length), CYCLE_MS);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const shown = inView || reduce;
  const enter = (delay: number, from: { x?: number; y?: number; scale?: number }) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, ...from },
          animate: shown ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined,
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <figure className="w-full">
      <div
        ref={wrapRef}
        className={`relative grid gap-y-14 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center md:gap-x-16 lg:gap-x-24 ${compact ? "" : "py-2"}`}
      >
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-visible"
          width={paths.w}
          height={paths.h}
          viewBox={`0 0 ${paths.w || 1} ${paths.h || 1}`}
        >
          {paths.inputs.map((d, i) => (
            <g key={`in-${i}`}>
              <motion.path
                d={d}
                fill="none"
                stroke="#CBD5E1"
                strokeWidth={2}
                initial={reduce ? false : { pathLength: 0 }}
                animate={shown ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.8, delay: 0.35 + i * 0.08, ease: "easeOut" }}
              />
              {shown && !reduce && (
                <path
                  d={d}
                  pathLength={1}
                  fill="none"
                  className="beam-flow beam-in"
                  style={{ animationDelay: `${1.1 + i * 0.3}s` }}
                />
              )}
            </g>
          ))}
          {paths.outputs.map((d, i) => (
            <g key={`out-${i}`}>
              <motion.path
                d={d}
                fill="none"
                stroke={i === active && !reduce ? "#FDBA74" : "#CBD5E1"}
                strokeWidth={2}
                initial={reduce ? false : { pathLength: 0 }}
                animate={shown ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.8, delay: 0.8 + i * 0.08, ease: "easeOut" }}
              />
              {shown && !reduce && (
                <path
                  d={d}
                  pathLength={1}
                  fill="none"
                  className={`beam-flow ${i === active ? "beam-out-active" : "beam-out"}`}
                  style={{ animationDelay: `${1.6 + i * 0.25}s` }}
                />
              )}
            </g>
          ))}
        </svg>

        {/* ERP sources */}
        <div className="relative z-10 grid grid-cols-2 gap-2.5 md:grid-cols-1 md:gap-3">
          {sources.map((source, i) => (
            <motion.div
              key={source}
              ref={(el: HTMLDivElement | null) => { sourceRefs.current[i] = el; }}
              {...enter(0.1 + i * 0.08, { x: -18 })}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm md:max-w-[240px] md:justify-self-start"
            >
              <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-50 font-mono text-xs font-bold text-brand-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-semibold text-ink sm:text-base">{source}</span>
            </motion.div>
          ))}
        </div>

        {/* AI core */}
        <motion.div
          ref={coreRef}
          {...enter(0.45, { scale: 0.7 })}
          className="relative z-10 mx-auto grid size-28 place-items-center md:size-32"
        >
          {!reduce && <span aria-hidden className="core-ping absolute inset-0 rounded-full bg-brand-400/40" />}
          <span aria-hidden className="core-spin absolute -inset-[5px] rounded-full bg-[conic-gradient(from_0deg,#1d5bd8,#60a5fa,#f97316,#1d5bd8)]" />
          <span aria-hidden className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 shadow-[0_18px_40px_-12px_rgba(29,91,216,0.65)]" />
          <span className="relative px-3 text-center text-white">
            <span aria-hidden className="block text-3xl font-bold leading-none md:text-4xl">AI</span>
            <span className="mt-1 block text-[11px] font-semibold leading-tight opacity-90 md:text-xs">{coreLabel}</span>
          </span>
        </motion.div>

        {/* Models */}
        <div className="relative z-10 grid grid-cols-3 gap-2.5 md:grid-cols-1 md:gap-3">
          {AI_MODELS.map((model, i) => {
            const on = i === active && !reduce;
            return (
              <motion.div
                key={model.name}
                ref={(el: HTMLDivElement | null) => { modelRefs.current[i] = el; }}
                {...enter(0.7 + i * 0.1, { x: 18 })}
                className={`flex flex-col items-center gap-2 rounded-2xl border bg-white p-3 text-center transition-[border-color,box-shadow] duration-500 md:max-w-[260px] md:flex-row md:justify-self-end md:gap-4 md:p-4 md:text-left ${
                  on ? "border-orange-300 shadow-[0_14px_34px_-14px_rgba(249,115,22,0.55)]" : "border-slate-200 shadow-sm"
                }`}
              >
                <span className={`grid size-11 shrink-0 place-items-center rounded-full md:size-12 ${model.dark ? "bg-slate-900" : "bg-white ring-1 ring-slate-200"}`}>
                  <Image src={model.logo} alt="" width={26} height={26} unoptimized className="object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="block font-bold leading-tight text-ink md:text-lg">{model.name}</span>
                  <span className="block text-xs text-slate-500 md:text-sm">{model.vendor}</span>
                  <span
                    aria-hidden={!on}
                    className={`mt-1 hidden items-center gap-1.5 text-xs font-semibold text-orange-600 transition-opacity duration-500 md:flex ${on ? "opacity-100" : "opacity-0"}`}
                  >
                    <span className="size-1.5 rounded-full bg-orange-500" />{activeLabel}
                  </span>
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
      <figcaption className="mt-5 text-center text-xs text-slate-400">{caption}</figcaption>
    </figure>
  );
}
