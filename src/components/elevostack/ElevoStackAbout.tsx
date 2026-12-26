"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { AnimatedRule, ImageReveal, Reveal } from "@/components/elevostack/ElevoStackMotion";
import { ElevoStackAboutArtwork } from "@/components/elevostack/ElevoStackVisuals";
import { ELEVOSTACK_PILLARS } from "@/data/elevostack";

export function ElevoStackAbout() {
  const [activePillar, setActivePillar] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const dialRotation = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="elevostack-about-heading"
      className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-20 lg:py-24 border-b border-stone-900/10 bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12 lg:items-center">
          <div className="lg:col-span-6 min-w-0">
            <ImageReveal>
              <ElevoStackAboutArtwork scrollRotation={reduced ? undefined : dialRotation} />
            </ImageReveal>
          </div>

          <div className="lg:col-span-6 min-w-0 space-y-6 sm:space-y-8 lg:space-y-10">
            <Reveal>
              <div className="flex items-center gap-3 mb-3">
                <AnimatedRule />
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8a6534]">
                  About ElevoStack
                </p>
              </div>
              <h2
                id="elevostack-about-heading"
                className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#121316] leading-[1.12]"
              >
                Engineering digital products{" "}
                <span className="elevo-tech-gradient-text">built to scale</span>.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-stone-600 leading-relaxed">
                Companies partner with ElevoStack when off-the-shelf software holds them
                back. We design, architect, and launch fast websites, mobile apps,
                and AI automation systems tailored to your business.
              </p>
            </Reveal>

            <div className="divide-y divide-stone-200 border-y border-stone-200 overflow-hidden">
              {ELEVOSTACK_PILLARS.map((pillar, idx) => {
                const isActive = idx === activePillar;
                return (
                  <motion.button
                    key={pillar.word}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    onMouseEnter={() => setActivePillar(idx)}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full text-left py-4 sm:py-5 px-2.5 sm:px-3 transition-colors group"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="about-pillar-bar"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-[#b5894c]"
                      />
                    )}
                    <div className="flex items-baseline gap-3.5 sm:gap-5 pl-3 min-w-0">
                      <span
                        className={`font-mono text-xs shrink-0 transition-colors ${
                          isActive ? "text-[#8a6534] font-semibold" : "text-stone-400"
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <div className="space-y-1 min-w-0 flex-1">
                        <h3 className="font-sans text-base sm:text-lg font-semibold text-[#121316] group-hover:text-[#8a6534] transition-colors">
                          {pillar.word}
                        </h3>
                        <motion.p
                          animate={
                            reduced
                              ? undefined
                              : { opacity: isActive ? 1 : 0.72 }
                          }
                          transition={{ duration: 0.25 }}
                          className="text-sm text-stone-600 leading-relaxed"
                        >
                          {pillar.text}
                        </motion.p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
