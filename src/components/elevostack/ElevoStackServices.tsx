"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Cpu,
  Palette,
  Smartphone,
  Sparkles,
  CheckCircle2,
  Globe,
} from "lucide-react";
import { AnimatedRule, Reveal } from "@/components/elevostack/ElevoStackMotion";
import { ELEVOSTACK_SERVICES } from "@/data/elevostack";

const SERVICE_ICONS = {
  "web-engineering": Globe,
  "mobile-apps": Smartphone,
  "ai-systems": Cpu,
  "product-design": Palette,
} as const;

function DisciplineStage({
  service,
}: {
  service: (typeof ELEVOSTACK_SERVICES)[number];
}) {
  const reduced = useReducedMotion();
  const Icon = SERVICE_ICONS[service.id];

  return (
    <div className="relative rounded-3xl border border-stone-900/10 bg-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_70px_-28px_rgba(18,19,22,0.14)] overflow-hidden lg:min-h-[430px] flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#b5894c]/18 blur-3xl"
      />

      <div className="relative z-10 rounded-2xl border border-stone-200/80 bg-gradient-to-br from-[#faf9f5] to-[#f1ebe0] p-4 sm:p-6 lg:p-7 overflow-hidden">
        {service.id === "web-engineering" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#b5894c]" />
                <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-stone-300" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-stone-500">
                SaaS &amp; Web Platform Live UI
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: "Fast Load", val: "0.4s" },
                { label: "SEO Ready", val: "100%" },
                { label: "Cloud Sync", val: "Live" },
              ].map((col, idx) => (
                <motion.div
                  key={col.label}
                  animate={
                    reduced
                      ? undefined
                      : { y: idx === 1 ? [-4, 4, -4] : [3, -3, 3] }
                  }
                  transition={{ duration: 4 + idx * 0.6, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-xl border border-stone-900/10 bg-white p-3.5 space-y-1 shadow-xs"
                >
                  <span className="font-mono text-[10px] text-[#8a6534]">{col.label}</span>
                  <p className="font-sans text-lg font-bold text-[#121316]">{col.val}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {service.id === "mobile-apps" && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <motion.div
              animate={reduced ? undefined : { y: [-5, 5, -5], rotate: [-2, 1, -2] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="w-40 rounded-[24px] border border-stone-900/15 bg-[#121316] p-3.5 text-white shadow-xl space-y-2.5"
            >
              <div className="mx-auto h-1 w-8 rounded-full bg-white/25" />
              <div className="rounded-xl bg-[#b5894c]/25 border border-[#b5894c]/40 p-2.5 space-y-1">
                <p className="font-mono text-[9px] text-[#e5c896]">iOS &amp; Android</p>
                <p className="text-xs font-medium">Real-Time App Sync</p>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>Offline resilient</span>
              </div>
            </motion.div>
            <motion.div
              animate={reduced ? undefined : { y: [4, -4, 4] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
              className="grid grid-cols-2 sm:grid-cols-1 gap-2 w-full sm:w-auto"
            >
              <div className="rounded-xl border border-stone-900/10 bg-white px-4 py-2.5 shadow-xs">
                <p className="font-mono text-[10px] text-[#8a6534]">APP STORE &amp; PLAY</p>
                <p className="text-xs font-semibold text-[#121316]">Full Release Managed</p>
              </div>
              <div className="rounded-xl border border-stone-900/10 bg-white px-4 py-2.5 shadow-xs">
                <p className="font-mono text-[10px] text-[#8a6534]">PERFORMANCE</p>
                <p className="text-xs font-semibold text-[#121316]">60fps Native Feel</p>
              </div>
            </motion.div>
          </div>
        )}

        {service.id === "ai-systems" && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="rounded-2xl bg-[#121316] p-4 text-white space-y-2.5 w-full sm:w-auto flex-1">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#e5c896]">
                  AI COPILOT ACTIVE
                </span>
                <Sparkles className="h-3.5 w-3.5 text-[#e5c896]" aria-hidden="true" />
              </div>
              <div className="flex items-end gap-1.5 h-8">
                {[0.3, 0.85, 0.55, 1, 0.65, 0.9, 0.45].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={
                      reduced
                        ? undefined
                        : { scaleY: [h, Math.min(1, h + 0.4), h * 0.5, h] }
                    }
                    transition={{
                      duration: 1.35,
                      repeat: Infinity,
                      delay: i * 0.14,
                      ease: "easeInOut",
                    }}
                    style={{ transformOrigin: "bottom" }}
                    className="w-2 h-8 rounded-full bg-gradient-to-t from-[#b5894c] to-[#e5c896]"
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2 w-full sm:w-auto">
              {["Trained on your docs", "24/7 smart support", "CRM & workflow sync"].map(
                (step, i) => (
                  <motion.div
                    key={step}
                    animate={reduced ? undefined : { opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6 }}
                    className="flex items-center gap-2 rounded-xl border border-stone-900/10 bg-white px-3.5 py-2 text-xs font-medium text-[#121316]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#8a6534]" aria-hidden="true" />
                    <span>{step}</span>
                  </motion.div>
                )
              )}
            </div>
          </div>
        )}

        {service.id === "product-design" && (
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <motion.div
              animate={reduced ? undefined : { y: [-4, 4, -4], rotate: [-1, 1, -1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="sm:col-span-7 rounded-2xl bg-[#121316] p-5 text-[#faf9f5] shadow-lg space-y-3"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e5c896]">
                UI/UX &amp; Cloud System
              </span>
              <p className="font-sans text-lg font-bold">
                Prototype to Production
              </p>
              <div className="flex items-center gap-2 pt-1">
                {["#faf9f5", "#b5894c", "#8a6534", "#27272a"].map((hex, i) => (
                  <motion.span
                    key={hex}
                    animate={reduced ? undefined : { scale: [1, 1.2, 1] }}
                    transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.35 }}
                    style={{ backgroundColor: hex }}
                    className="h-5 w-5 rounded-full border border-white/25"
                  />
                ))}
              </div>
            </motion.div>
            <div className="sm:col-span-5 space-y-2.5">
              {["Interactive UI Flows", "REST & GraphQL APIs", "Cloud Security"].map(
                (label, i) => (
                  <motion.div
                    key={label}
                    initial={reduced ? false : { opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-xl border border-stone-900/10 bg-white px-3 py-2 text-xs font-medium text-[#121316] shadow-2xs"
                  >
                    {label}
                  </motion.div>
                )
              )}
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 mt-7 space-y-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#121316] text-[#e5c896]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8a6534]">
              {service.cadence}
            </span>
            <h3 className="font-sans text-2xl font-bold text-[#121316]">
              {service.title}
            </h3>
          </div>
        </div>

        <p className="text-base text-stone-600 leading-relaxed">{service.summary}</p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-5">
          <div className="flex flex-wrap gap-2">
            {service.deliverables.map((item) => (
              <span
                key={item}
                className="rounded-full border border-stone-200 bg-[#faf9f5] px-3.5 py-1 text-xs font-medium text-stone-700"
              >
                {item}
              </span>
            ))}
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#121316] px-5 py-2.5 text-xs font-semibold text-[#faf9f5] hover:bg-[#27272a] transition-colors"
          >
            <span>Start This Scope</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#d4b079]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ElevoStackServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ELEVOSTACK_SERVICES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [reduced, paused]);

  const activeService = ELEVOSTACK_SERVICES[activeIndex] ?? ELEVOSTACK_SERVICES[0];

  return (
    <section
      id="services"
      aria-labelledby="elevostack-services-heading"
      className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-20 lg:py-24 border-b border-stone-900/10 bg-[#faf9f5] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-8 sm:space-y-12 lg:space-y-14">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <AnimatedRule />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8a6534]">
                Engineering Services
              </p>
            </div>
            <h2
              id="elevostack-services-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#121316] leading-[1.12]"
            >
              Software built across{" "}
              <span className="elevo-tech-gradient-text">every platform</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm sm:text-base text-stone-600">
            Select a capability below to inspect how we build and ship each product layer.
          </p>
        </Reveal>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch"
        >
          <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-3">
            {ELEVOSTACK_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id];
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`relative w-full text-left rounded-2xl border p-5 transition-all ${isSelected
                    ? "border-[#b5894c]/60 bg-white shadow-md"
                    : "border-stone-900/8 bg-white/55 hover:bg-white"
                    }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="service-active-indicator"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute left-0 top-4 bottom-4 w-[3.5px] rounded-full bg-[#b5894c]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-4 pl-2">
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${isSelected
                          ? "bg-[#121316] text-[#e5c896] border-[#121316]"
                          : "bg-[#faf9f5] text-[#121316] border-stone-200"
                          }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="font-mono text-[11px] text-[#8a6534]">
                          {service.number} &middot; {service.cadence}
                        </span>
                        <h3 className="font-sans text-base sm:text-lg font-semibold text-[#121316]">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 transition-transform ${isSelected
                        ? "text-[#8a6534] translate-x-0.5 -translate-y-0.5"
                        : "text-stone-400"
                        }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={reduced ? false : { opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <DisciplineStage service={activeService} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
