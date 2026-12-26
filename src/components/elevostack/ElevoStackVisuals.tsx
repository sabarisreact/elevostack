"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import {
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Layers,
  Cpu,
  Globe,
} from "lucide-react";
import { TiltSurface } from "@/components/elevostack/ElevoStackMotion";
import { ELEVOSTACK_BRAIN_SERVICES } from "@/data/elevostack";

const BRAIN_NODES: readonly { cx: number; cy: number; r: number }[] = [
  { cx: 160, cy: 70, r: 4 },
  { cx: 128, cy: 58, r: 3.3 },
  { cx: 192, cy: 58, r: 3.3 },
  { cx: 98, cy: 70, r: 3.1 },
  { cx: 222, cy: 70, r: 3.1 },
  { cx: 74, cy: 96, r: 3.5 },
  { cx: 246, cy: 96, r: 3.5 },
  { cx: 114, cy: 96, r: 3.8 },
  { cx: 206, cy: 96, r: 3.8 },
  { cx: 142, cy: 98, r: 3.4 },
  { cx: 178, cy: 98, r: 3.4 },
  { cx: 66, cy: 130, r: 3.2 },
  { cx: 254, cy: 130, r: 3.2 },
  { cx: 98, cy: 128, r: 3.9 },
  { cx: 222, cy: 128, r: 3.9 },
  { cx: 134, cy: 132, r: 3.6 },
  { cx: 186, cy: 132, r: 3.6 },
  { cx: 160, cy: 124, r: 4.4 },
  { cx: 82, cy: 162, r: 3.4 },
  { cx: 238, cy: 162, r: 3.4 },
  { cx: 116, cy: 164, r: 3.6 },
  { cx: 204, cy: 164, r: 3.6 },
  { cx: 146, cy: 164, r: 3.2 },
  { cx: 174, cy: 164, r: 3.2 },
  { cx: 118, cy: 188, r: 3 },
  { cx: 202, cy: 188, r: 3 },
  { cx: 160, cy: 184, r: 3.8 },
];

const BRAIN_EDGES: readonly [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6],
  [1, 7], [2, 8], [0, 9], [0, 10], [9, 10], [7, 9], [8, 10],
  [5, 7], [6, 8], [5, 11], [6, 12], [11, 13], [12, 14],
  [7, 13], [8, 14], [9, 15], [10, 16], [9, 17], [10, 17],
  [13, 15], [14, 16], [15, 17], [16, 17], [11, 18], [12, 19],
  [13, 18], [14, 19], [13, 20], [14, 21], [15, 20], [16, 21],
  [15, 22], [16, 23], [17, 22], [17, 23], [18, 20], [19, 21],
  [20, 22], [21, 23], [22, 23], [20, 24], [21, 25], [22, 26],
  [23, 26], [24, 26], [25, 26],
];

const FLOATING_MOTES = [
  { left: "28%", delay: 0, duration: 4.5 },
  { left: "39%", delay: 1.1, duration: 5.2 },
  { left: "50%", delay: 0.6, duration: 4.2 },
  { left: "61%", delay: 1.7, duration: 5.0 },
  { left: "72%", delay: 0.9, duration: 4.6 },
] as const;

/**
 * 1. HERO: Scaled & fully-visible Sculptural Neural Brain & 6 Orbiting Nodes
 * sized cleanly so nothing clips on laptop (1280x720) or mobile (360px).
 */
export function ElevoStackHeroArtwork() {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ELEVOSTACK_BRAIN_SERVICES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [reduced, paused]);

  const activeService = ELEVOSTACK_BRAIN_SERVICES[activeIdx] ?? ELEVOSTACK_BRAIN_SERVICES[0];

  return (
    <TiltSurface intensity={5} className="w-full">
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative h-[325px] sm:h-[420px] lg:h-[465px] w-full flex flex-col justify-between overflow-visible"
      >
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { scale: [1, 1.14, 1], opacity: [0.22, 0.36, 0.22] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 sm:h-72 sm:w-72 rounded-full bg-[#b5894c]/25 blur-[90px]"
        />

        <div className="relative z-10 flex-1 flex items-center justify-center">
          <motion.div
            aria-hidden="true"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute h-[84%] w-[84%] max-w-[360px] rounded-full border border-dashed border-[#b5894c]/40"
          />
          <motion.div
            aria-hidden="true"
            animate={reduced ? undefined : { rotate: -360 }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute h-[64%] w-[64%] max-w-[270px] rounded-full border border-stone-900/12"
          />

          {!reduced && (
            <>
              <motion.div
                aria-hidden="true"
                animate={{ scale: [0.65, 1.38], opacity: [0.35, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: "easeOut" }}
                className="pointer-events-none absolute h-36 w-36 sm:h-44 sm:w-44 rounded-full border border-[#b5894c]/40"
              />
              <motion.div
                aria-hidden="true"
                animate={{ scale: [0.65, 1.38], opacity: [0.35, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, delay: 1.8, ease: "easeOut" }}
                className="pointer-events-none absolute h-36 w-36 sm:h-44 sm:w-44 rounded-full border border-[#b5894c]/40"
              />
            </>
          )}

          {!reduced &&
            FLOATING_MOTES.map((mote, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                style={{ left: mote.left }}
                animate={{ y: [50, -50], opacity: [0, 0.85, 0] }}
                transition={{
                  duration: mote.duration,
                  repeat: Infinity,
                  delay: mote.delay,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-10 h-1.5 w-1.5 rounded-full bg-[#b5894c]"
              />
            ))}

          {/* 3D Orbital Pedestal cleanly inside bounds */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-[70%] h-14 flex items-center justify-center"
          >
            <div
              style={{ transform: "perspective(500px) rotateX(74deg)" }}
              className="relative h-36 w-36 sm:h-44 sm:w-44 flex items-center justify-center"
            >
              <motion.div
                animate={reduced ? undefined : { rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-[#b5894c]/55"
              />
              <motion.div
                animate={reduced ? undefined : { rotate: -360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-[#121316]/25"
              />
              <div className="h-16 w-16 rounded-full bg-[#b5894c]/22 blur-sm" />
            </div>
          </div>

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full z-10"
          >
            {ELEVOSTACK_BRAIN_SERVICES.map((svc, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <motion.line
                  key={`tether-${svc.id}`}
                  x1="50"
                  y1="47"
                  x2={svc.x}
                  y2={svc.y}
                  stroke={isSelected ? "#b5894c" : "#121316"}
                  strokeWidth={isSelected ? "0.55" : "0.25"}
                  strokeOpacity={isSelected ? 0.85 : 0.16}
                  strokeDasharray="1.6 1.6"
                  animate={
                    reduced
                      ? undefined
                      : { strokeOpacity: isSelected ? [0.55, 0.95, 0.55] : 0.16 }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              );
            })}
          </svg>

          {/* Richer Sculpted Neural Brain SVG */}
          <motion.div
            animate={reduced ? undefined : { y: [-5, 5, -5] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-20 w-[56%] sm:w-[54%] max-w-[245px] -mt-3"
          >
            <svg
              viewBox="0 0 320 245"
              fill="none"
              aria-label="Animated neural brain representing ElevoStack software engineering capabilities"
              className="w-full h-auto drop-shadow-[0_14px_28px_rgba(181,137,76,0.24)]"
            >
              <defs>
                <radialGradient id="elevoBrainWarmAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#e5c896" stopOpacity="0.55" />
                  <stop offset="65%" stopColor="#b5894c" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#b5894c" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="elevoBrainStroke" x1="60" y1="50" x2="260" y2="195" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#121316" />
                  <stop offset="50%" stopColor="#8a6534" />
                  <stop offset="100%" stopColor="#121316" />
                </linearGradient>
              </defs>

              <ellipse cx="160" cy="122" rx="115" ry="82" fill="url(#elevoBrainWarmAura)" />

              <path
                d="M158 50 C128 44, 96 54, 78 76 C56 98, 56 138, 74 162 C88 180, 114 192, 146 186 C154 184, 158 176, 158 164 V50 Z"
                stroke="url(#elevoBrainStroke)"
                strokeWidth="1.8"
                strokeOpacity="0.7"
                fill="#ffffff"
                fillOpacity="0.72"
              />
              <path
                d="M162 50 C192 44, 224 54, 242 76 C264 98, 264 138, 246 162 C232 180, 206 192, 174 186 C166 184, 162 176, 162 164 V50 Z"
                stroke="url(#elevoBrainStroke)"
                strokeWidth="1.8"
                strokeOpacity="0.7"
                fill="#ffffff"
                fillOpacity="0.72"
              />

              {BRAIN_EDGES.map(([a, b], idx) => {
                const n1 = BRAIN_NODES[a];
                const n2 = BRAIN_NODES[b];
                return (
                  <motion.line
                    key={`edge-${a}-${b}`}
                    x1={n1.cx}
                    y1={n1.cy}
                    x2={n2.cx}
                    y2={n2.cy}
                    stroke={idx % 3 === 0 ? "#b5894c" : "#121316"}
                    strokeWidth={idx % 3 === 0 ? "1.35" : "0.85"}
                    animate={
                      reduced
                        ? undefined
                        : { strokeOpacity: idx % 3 === 0 ? [0.35, 0.95, 0.35] : [0.16, 0.48, 0.16] }
                    }
                    transition={{
                      duration: 2.6 + (idx % 4) * 0.45,
                      repeat: Infinity,
                      delay: (idx % 7) * 0.2,
                      ease: "easeInOut",
                    }}
                  />
                );
              })}

              {BRAIN_NODES.map((node, idx) => (
                <motion.circle
                  key={`node-${idx}`}
                  cx={node.cx}
                  cy={node.cy}
                  r={node.r}
                  fill={idx % 3 === 0 ? "#b5894c" : "#121316"}
                  animate={
                    reduced
                      ? undefined
                      : {
                        r: [node.r, node.r * 1.4, node.r],
                        opacity: [0.6, 1, 0.6],
                      }
                  }
                  transition={{
                    duration: 2.4 + (idx % 3) * 0.5,
                    repeat: Infinity,
                    delay: (idx % 6) * 0.25,
                    ease: "easeInOut",
                  }}
                />
              ))}

              <g>
                <rect
                  x="114"
                  y="109"
                  width="92"
                  height="28"
                  rx="14"
                  fill="#121316"
                  stroke="#d4b079"
                  strokeWidth="1.6"
                />
                <text
                  x="160"
                  y="126.5"
                  textAnchor="middle"
                  fill="#faf9f5"
                  fontSize="10.5"
                  fontWeight="700"
                  letterSpacing="1"
                >
                  ElevoStack
                </text>
              </g>
            </svg>
          </motion.div>

          {ELEVOSTACK_BRAIN_SERVICES.map((svc, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <motion.button
                key={svc.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                style={{
                  left: `clamp(54px, ${svc.x}%, calc(100% - 54px))`,
                  top: `${svc.y}%`,
                }}
                animate={
                  reduced
                    ? undefined
                    : {
                      y: idx % 2 === 0 ? [-2.5, 2.5, -2.5] : [2.5, -2.5, 2.5],
                      scale: isSelected ? 1.07 : 1,
                    }
                }
                whileHover={reduced ? undefined : { scale: 1.1 }}
                transition={{
                  y: {
                    duration: 3.6 + idx * 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                  scale: { type: "spring", stiffness: 320, damping: 22 },
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-30 rounded-full px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[9.5px] sm:text-[11px] font-medium whitespace-nowrap backdrop-blur-md transition-all border ${isSelected
                  ? "bg-[#121316] text-[#faf9f5] border-[#b5894c] shadow-[0_10px_22px_-6px_rgba(181,137,76,0.45)] font-semibold"
                  : "bg-white/95 text-[#121316] border-stone-900/12 hover:border-[#b5894c] shadow-sm"
                  }`}
              >
                {svc.label}
              </motion.button>
            );
          })}
        </div>

        {/* Bottom Spotlight Bar cleanly positioned inside Hero height */}
        <div className="relative z-20 mx-auto w-full max-w-md rounded-2xl elevo-glass px-3.5 sm:px-4 py-2.5 sm:py-3 shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8a6534]">
                  {activeService.label}
                </p>
                <p className="mt-0.5 text-xs text-stone-700 line-clamp-2 sm:truncate">
                  {activeService.summary}
                </p>
              </div>
              <span className="font-mono text-[11px] font-semibold text-[#8a6534] shrink-0">
                ElevoStack
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </TiltSurface>
  );
}

/**
 * 2. ABOUT: Unique 3-Tier Floating Isometric Software Architecture Stack
 * (completely distinct visual from a code box, clearly showing Web/API/Cloud layers).
 */
export function ElevoStackAboutArtwork({
  scrollRotation,
}: {
  scrollRotation?: MotionValue<number>;
}) {
  const reduced = useReducedMotion();

  const stackLayers = [
    {
      step: "01",
      title: "Customer Experience Layer",
      detail: "Web Apps, iOS, Android & Client Dashboards",
      icon: Globe,
      bg: "bg-[#121316] text-[#faf9f5] border-[#b5894c]/50 shadow-2xl",
      accent: "text-[#e5c896]",
    },
    {
      step: "02",
      title: "Business Logic & APIs",
      detail: "Secure Integrations, Billing & Smart Workflows",
      icon: Layers,
      bg: "bg-white text-[#121316] border-stone-900/12 shadow-lg",
      accent: "text-[#8a6534]",
    },
    {
      step: "03",
      title: "AI & Cloud Foundation",
      detail: "Automated Scaling, Backups & Intelligent Search",
      icon: Cpu,
      bg: "bg-[#f5f0e4] text-[#121316] border-[#b5894c]/35 shadow-md",
      accent: "text-[#8a6534]",
    },
  ] as const;

  return (
    <TiltSurface intensity={4.5} className="w-full max-w-[490px] mx-auto">
      <div className="relative py-2 sm:py-4 px-0 sm:px-4 space-y-3 sm:space-y-4">
        {/* Vertical golden connection spine behind the floating layers */}
        <motion.div
          aria-hidden="true"
          style={scrollRotation && !reduced ? { rotate: scrollRotation } : undefined}
          className="pointer-events-none hidden sm:block absolute -top-4 right-0 h-28 w-28 rounded-full border border-dashed border-[#b5894c]/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-6 bottom-6 w-px -translate-x-1/2 bg-gradient-to-b from-[#b5894c] via-stone-300 to-[#b5894c]"
        />

        {stackLayers.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <motion.div
              key={layer.step}
              initial={reduced ? false : { opacity: 0, y: 18, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              animate={
                reduced
                  ? undefined
                  : { y: idx === 1 ? [-3, 3, -3] : idx === 0 ? [-4, 4, -4] : [3, -3, 3] }
              }
              transition={{
                opacity: { duration: 0.5, delay: idx * 0.1 },
                y: { duration: 4.5 + idx * 0.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className={`relative z-10 rounded-2xl border p-4 sm:p-5 flex items-center justify-between gap-3 sm:gap-4 ${layer.bg}`}
            >
              <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0">
                <span className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-[#b5894c]/20 border border-[#b5894c]/35">
                  <Icon className={`h-4 w-4 sm:h-5 sm:w-5 ${layer.accent}`} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${layer.accent}`}>
                    Layer {layer.step}
                  </span>
                  <h3 className="font-sans text-sm sm:text-lg font-bold leading-snug">
                    {layer.title}
                  </h3>
                  <p className="text-xs opacity-80 leading-relaxed">{layer.detail}</p>
                </div>
              </div>
              <span className="hidden sm:inline-block h-2.5 w-2.5 rounded-full bg-[#b5894c] shrink-0" />
            </motion.div>
          );
        })}
      </div>
    </TiltSurface>
  );
}

/**
 * 3. SHOWCASE: 3 Responsive, Visually Different Software Blueprint Silhouettes
 *    - "editorial": Light Ivory Glass Analytics Canvas with Animated Drawn Spline Curve
 *    - "ai": Dual Upright Floating Smartphones
 *    - "web": Fanned 3-Layer Enterprise Portal Stack
 */
export function ElevoStackShowcaseArtwork({
  variant,
  modeId,
  client,
  modeHeadline,
  metricLabel,
  metricValue,
}: {
  variant: "web" | "ai" | "editorial";
  modeId: string;
  client: string;
  modeHeadline: string;
  metricLabel: string;
  metricValue: string;
}) {
  const reduced = useReducedMotion();

  if (variant === "editorial") {
    return (
      <TiltSurface intensity={4} className="w-full">
        <div className="relative rounded-3xl border border-stone-900/12 bg-gradient-to-br from-white via-[#faf9f5] to-[#efe7d8] p-4 sm:p-8 text-[#121316] shadow-[0_28px_68px_-24px_rgba(18,19,22,0.16)] overflow-hidden space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-900/10 pb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8a6534]">
              {client} &middot; Live Analytics
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#121316] px-3 py-0.5 font-mono text-[10px] text-[#e5c896]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Real-Time
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`saas-${modeId}`}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
            >
              <div className="sm:col-span-7 space-y-3">
                <p className="font-sans text-xl sm:text-2xl font-bold leading-snug text-[#121316]">
                  {modeHeadline}
                </p>
                {/* Animated SVG Spline Growth Chart */}
                <div className="rounded-2xl border border-stone-900/10 bg-white p-4 shadow-xs">
                  <svg viewBox="0 0 240 72" fill="none" className="w-full h-16" aria-hidden="true">
                    <defs>
                      <linearGradient id="elevoSplineFill" x1="0" y1="0" x2="0" y2="72" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#b5894c" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#b5894c" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 60 C44 54, 72 34, 114 40 C156 46, 184 18, 236 10 V70 H4 Z"
                      fill="url(#elevoSplineFill)"
                    />
                    <motion.path
                      d="M4 60 C44 54, 72 34, 114 40 C156 46, 184 18, 236 10"
                      stroke="#b5894c"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <circle cx="234" cy="11" r="4" fill="#121316" stroke="#b5894c" strokeWidth="2" />
                  </svg>
                </div>
              </div>

              <div className="sm:col-span-5 rounded-2xl bg-[#121316] p-5 text-[#faf9f5] shadow-xl">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#d4b079]">
                  {metricLabel}
                </span>
                <p className="mt-2 font-sans text-3xl sm:text-4xl font-bold text-[#e5c896]">
                  {metricValue}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </TiltSurface>
    );
  }

  if (variant === "ai") {
    return (
      <div className="relative py-4 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 inset-y-4 rounded-full bg-[#b5894c]/15 blur-3xl"
        />

        <motion.div
          animate={reduced ? undefined : { y: [-5, 5, -5] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-20 w-full max-w-[260px] rounded-[34px] border-4 border-[#27272a] bg-[#121316] p-5 text-white shadow-[0_32px_70px_-20px_rgba(18,19,22,0.45)] space-y-4"
        >
          <div className="mx-auto h-1.5 w-12 rounded-full bg-white/25" />
          <AnimatePresence mode="wait">
            <motion.div
              key={`ai-${modeId}`}
              initial={reduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.32 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#e5c896]">{client}</span>
                <Sparkles className="h-3.5 w-3.5 text-[#e5c896]" aria-hidden="true" />
              </div>
              <div className="rounded-2xl bg-[#b5894c]/22 border border-[#b5894c]/40 p-3.5 space-y-2">
                <p className="text-sm font-medium text-white leading-snug">{modeHeadline}</p>
                <div className="flex items-end gap-1 h-4">
                  {[0.4, 0.9, 0.6, 1, 0.5, 0.85].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={
                        reduced
                          ? undefined
                          : { scaleY: [h, Math.min(1, h + 0.4), h * 0.55, h] }
                      }
                      transition={{ duration: 1.3, repeat: Infinity, delay: i * 0.14 }}
                      style={{ transformOrigin: "bottom" }}
                      className="w-1.5 h-4 rounded-full bg-[#e5c896]"
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/8 px-3 py-2 text-[11px] text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Synced across iOS &amp; Android</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <motion.div
          animate={reduced ? undefined : { y: [5, -5, 5], rotate: [0, 2, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative z-10 w-full max-w-[230px] sm:max-w-[195px] flex flex-col justify-between rounded-[30px] border border-stone-900/12 bg-white p-5 shadow-2xl sm:h-64 space-y-4"
        >
          <div className="mx-auto h-1 w-10 rounded-full bg-stone-200" />
          <div className="my-auto space-y-2">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#8a6534]">
              <TrendingUp className="h-3 w-3" aria-hidden="true" />
              {metricLabel}
            </span>
            <p className="font-sans text-3xl sm:text-4xl font-bold text-[#121316]">
              {metricValue}
            </p>
            <p className="text-xs text-stone-500">
              Verified AI answers synced offline &amp; live.
            </p>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#faf9f5] overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-[#b5894c]" />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative py-6 px-2 sm:px-4 flex items-center justify-center">
      <motion.div
        animate={reduced ? undefined : { rotate: [-3.5, -2, -3.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:block absolute inset-x-10 top-3 bottom-7 rounded-3xl border border-stone-900/10 bg-[#ebe4d6] shadow-md"
      />
      <motion.div
        animate={reduced ? undefined : { rotate: [2.5, 1, 2.5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:block absolute inset-x-8 top-5 bottom-5 rounded-3xl border border-[#b5894c]/30 bg-[#f6f1e6] shadow-lg"
      />

      <div className="relative z-20 w-full rounded-3xl border border-stone-900/12 bg-white p-5 sm:p-9 shadow-[0_28px_60px_-22px_rgba(18,19,22,0.18)] space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#8a6534]">
            {client} &middot; Portal Architecture
          </span>
          <div className="flex gap-1.5">
            <span className="h-3.5 w-3.5 rounded-full bg-[#121316]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#b5894c]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#e5dfd3]" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`web-${modeId}`}
            initial={reduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.32 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          >
            <div className="space-y-2 max-w-sm">
              <p className="font-sans text-2xl sm:text-3xl font-bold text-[#121316]">
                {modeHeadline}
              </p>
              <p className="text-xs text-stone-500">
                Real-time APIs, approvals, and enterprise dispatch in one hub.
              </p>
            </div>
            <div className="rounded-2xl bg-[#121316] px-5 py-4 text-[#faf9f5] shrink-0 shadow-lg">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#d4b079]">
                {metricLabel}
              </span>
              <span className="font-sans text-2xl sm:text-3xl font-bold">
                {metricValue}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
