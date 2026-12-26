"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedCounter, AnimatedRule, Reveal } from "@/components/elevostack/ElevoStackMotion";
import { ELEVOSTACK_PROCESS_STEPS, ELEVOSTACK_STATS } from "@/data/elevostack";

const ADVANTAGES = [
  "Weekly working demos so you test real software every single sprint",
  "Modern web, iOS, Android, and AI integration under one engineering team",
  "Automated QA testing & cloud monitoring built in before launch day",
  "Complete source code, documentation, and IP ownership transferred to you",
] as const;

export function ElevoStackWhyChooseUs() {
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || paused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % ELEVOSTACK_PROCESS_STEPS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [reduced, paused]);

  const progressRatio = (activeStep + 1) / ELEVOSTACK_PROCESS_STEPS.length;

  return (
    <section
      id="process"
      aria-labelledby="elevostack-process-heading"
      className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-20 lg:py-24 border-b border-stone-900/10 bg-[#faf9f5] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-10 sm:space-y-14 lg:space-y-16">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 lg:items-end">
          <Reveal className="lg:col-span-6 min-w-0 space-y-5">
            <div className="flex items-center gap-3">
              <AnimatedRule />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8a6534]">
                Engineering Process
              </p>
            </div>
            <h2
              id="elevostack-process-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#121316] leading-[1.12]"
            >
              Predictable software delivery{" "}
              <span className="elevo-tech-gradient-text">from sprint one</span>.
            </h2>
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed">
              Great software shouldn&apos;t feel opaque. Our engineering process keeps
              architecture clear, releases weekly, and product quality measurable.
            </p>
          </Reveal>

          <div className="lg:col-span-6 min-w-0">
            <ul className="space-y-3 border-l border-stone-300 pl-4 sm:pl-6">
              {ADVANTAGES.map((point, idx) => (
                <Reveal key={point} delay={idx * 0.08} y={16}>
                  <li className="flex items-start gap-3 text-sm sm:text-base text-stone-700">
                    <Check
                      className="h-4 w-4 text-[#8a6534] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="rounded-3xl border border-stone-900/10 bg-white p-6 sm:p-8 shadow-xs space-y-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8a6534]">
                Delivery Pipeline
              </span>
              <span className="font-mono text-xs text-stone-400">
                Phase 0{activeStep + 1} of 0{ELEVOSTACK_PROCESS_STEPS.length}
              </span>
            </div>

            <div className="relative h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
              <motion.div
                animate={{ scaleX: progressRatio }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#8a6534] via-[#b5894c] to-[#e5c896]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ELEVOSTACK_PROCESS_STEPS.map((item, idx) => {
                const isActive = idx === activeStep;
                const isPassed = idx <= activeStep;
                return (
                  <motion.button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    animate={reduced ? undefined : { y: isActive ? -4 : 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                    className={`relative text-left rounded-2xl p-5 transition-colors border ${
                      isActive
                        ? "border-[#b5894c]/60 bg-[#faf9f5] shadow-md"
                        : isPassed
                          ? "border-stone-200/80 bg-stone-50/40"
                          : "border-transparent bg-transparent hover:bg-stone-50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isPassed ? "text-[#8a6534]" : "text-stone-400"
                        }`}
                      >
                        {item.step}
                      </span>
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors ${
                          isActive
                            ? "bg-[#b5894c] ring-4 ring-[#b5894c]/20"
                            : isPassed
                              ? "bg-[#b5894c]"
                              : "bg-stone-200"
                        }`}
                      />
                    </div>
                    <h3 className="mt-2 font-sans text-lg font-bold text-[#121316]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-5 sm:gap-8 border-t border-stone-200 pt-8 sm:pt-12 lg:grid-cols-4">
          {ELEVOSTACK_STATS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.08} className="group space-y-1.5 sm:space-y-2">
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <svg viewBox="0 0 40 40" className="h-8 w-8 sm:h-10 sm:w-10 -rotate-90 shrink-0" aria-hidden="true">
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    fill="none"
                    stroke="rgba(18,19,22,0.08)"
                    strokeWidth="2.5"
                  />
                  <motion.circle
                    cx="20"
                    cy="20"
                    r="16"
                    fill="none"
                    stroke="#b5894c"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={reduced ? { pathLength: 0.9 } : { pathLength: 0 }}
                    whileInView={{ pathLength: 0.92 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.2, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="font-sans text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#121316] transition-transform duration-300 group-hover:scale-105 origin-left">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
              </div>
              <div className="text-sm font-semibold text-[#8a6534]">
                {stat.label}
              </div>
              <div className="text-xs text-stone-500">{stat.note}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
