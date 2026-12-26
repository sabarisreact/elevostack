"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AnimatedRule, Reveal } from "@/components/elevostack/ElevoStackMotion";
import { ELEVOSTACK_FAQS } from "@/data/elevostack";

export function ElevoStackFaq() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const reduced = useReducedMotion();

  return (
    <section
      id="faq"
      aria-labelledby="elevostack-faq-heading"
      className="scroll-mt-20 sm:scroll-mt-24 py-12 sm:py-20 lg:py-24 border-b border-stone-900/10 bg-white overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5 min-w-0 space-y-5">
            <div className="flex items-center gap-3">
              <AnimatedRule />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#8a6534]">
                Answers &amp; Clarity
              </p>
            </div>
            <h2
              id="elevostack-faq-heading"
              className="font-sans text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#121316] leading-[1.12]"
            >
              Common engineering{" "}
              <span className="elevo-tech-gradient-text">questions</span>.
            </h2>
            <p className="text-base text-stone-600 leading-relaxed">
              Clear answers on how ElevoStack scopes software timelines, protects
              source-code ownership, and integrates AI into existing systems.
            </p>
          </Reveal>

          <div className="lg:col-span-7 min-w-0 divide-y divide-stone-200 border-y border-stone-200">
            {ELEVOSTACK_FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-4 sm:py-5">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-start justify-between gap-4 text-left font-sans text-base sm:text-lg font-semibold text-[#121316] hover:text-[#8a6534] transition-colors"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-[#8a6534] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm sm:text-base text-stone-600 leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
