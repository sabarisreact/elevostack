"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { AnimatedRule, ImageReveal, ParallaxFrame, Reveal } from "@/components/elevostack/ElevoStackMotion";
import { ElevoStackShowcaseArtwork } from "@/components/elevostack/ElevoStackVisuals";
import { ELEVOSTACK_SHOWCASE_ITEMS, type ShowcaseItem } from "@/data/elevostack";

function ShowcaseCaseRow({ item, index }: { item: ShowcaseItem; index: number }) {
  const [activeModeIndex, setActiveModeIndex] = useState(0);
  const reduced = useReducedMotion();
  const activeMode = item.modes[activeModeIndex] ?? item.modes[0];
  const reversed = index % 2 === 1;

  return (
    <div className="grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
      <div className={`lg:col-span-7 min-w-0 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
        <ParallaxFrame offset={28}>
          <ImageReveal>
            <ElevoStackShowcaseArtwork
              variant={item.variant}
              modeId={activeMode.id}
              client={item.client}
              modeHeadline={activeMode.headline}
              metricLabel={activeMode.metricLabel}
              metricValue={activeMode.metricValue}
            />
          </ImageReveal>
        </ParallaxFrame>
      </div>

      <div className={`lg:col-span-5 min-w-0 ${reversed ? "lg:order-1" : "lg:order-2"}`}>
        <ParallaxFrame offset={-16}>
          <Reveal delay={0.08} className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8a6534]">
                {item.tag}
              </p>
              <span className="font-mono text-xs text-stone-400">
                {item.client} &middot; {item.year}
              </span>
            </div>

            <h3 className="font-sans text-2xl sm:text-3xl font-bold text-[#121316] leading-snug">
              {item.title}
            </h3>

            <p className="text-base text-stone-600 leading-relaxed">{item.description}</p>

            <div className="rounded-2xl border border-stone-900/10 bg-[#faf9f5] p-4 space-y-3">
              <div
                className="flex flex-wrap gap-1.5"
                role="tablist"
                aria-label={`${item.title} perspectives`}
              >
                {item.modes.map((mode, idx) => {
                  const selected = idx === activeModeIndex;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveModeIndex(idx)}
                      className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        selected ? "text-[#faf9f5]" : "text-stone-600 hover:text-[#121316]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId={`showcase-pill-${item.id}`}
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#121316]"
                        />
                      )}
                      <span className="relative z-10">{mode.label}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-sm text-stone-700 leading-relaxed">{activeMode.detail}</p>
            </div>

            <ul className="flex flex-wrap gap-2">
              {item.highlights.map((h, hIdx) => (
                <motion.li
                  key={h}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: hIdx * 0.08 }}
                  className="rounded-full border border-stone-200 bg-white px-3.5 py-1 text-xs font-medium text-stone-700"
                >
                  {h}
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </ParallaxFrame>
      </div>
    </div>
  );
}

export function ElevoStackShowcase() {
  return (
    <section
      id="showcase"
      aria-labelledby="elevostack-showcase-heading"
      className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-20 lg:py-24 border-b border-stone-900/10 bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-10 sm:space-y-14 lg:space-y-20">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3">
              <AnimatedRule />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8a6534]">
                Software Blueprints
              </p>
            </div>
            <h2
              id="elevostack-showcase-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#121316] leading-[1.12]"
            >
              Production software built for{" "}
              <span className="elevo-tech-gradient-text">real scale</span>.
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#121316] hover:text-[#8a6534] transition-colors"
          >
            <span>Request Architecture Demo</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>

        <div className="space-y-12 sm:space-y-16 lg:space-y-24">
          {ELEVOSTACK_SHOWCASE_ITEMS.map((item, idx) => (
            <ShowcaseCaseRow key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
