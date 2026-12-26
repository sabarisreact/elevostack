import { ArrowDown, ArrowUpRight, Terminal } from "lucide-react";
import {
  HeroReveal,
  ImageReveal,
  MagneticAction,
  MaskedLineReveal,
  ParallaxFrame,
} from "@/components/elevostack/ElevoStackMotion";
import { ElevoStackHeroArtwork } from "@/components/elevostack/ElevoStackVisuals";
import { ELEVOSTACK_BRAND, ELEVOSTACK_MARQUEE_ITEMS } from "@/data/elevostack";

export function ElevoStackHero() {
  const repeatedItems = [...ELEVOSTACK_MARQUEE_ITEMS, ...ELEVOSTACK_MARQUEE_ITEMS];

  return (
    <section
      id="top"
      className="relative lg:min-h-screen flex flex-col justify-between pt-20 sm:pt-24 lg:pt-24 overflow-hidden border-b border-stone-900/10 bg-[#faf9f5] elevo-grid-bg"
    >
      {/* Subtle Warm Alabaster & Champagne Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="elevo-ambient-gradient absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-[#b5894c]/16 blur-[120px]" />
        <div className="elevo-ambient-gradient absolute bottom-12 -left-24 h-[400px] w-[400px] rounded-full bg-stone-300/35 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8 w-full my-auto py-5 sm:py-8 lg:py-8">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-10">
          {/* Left: Sharp Software Company Typography & CTAs */}
          <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
            <HeroReveal delay={0.68} y={16}>
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-stone-900/12 bg-white/90 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#8a6534] shadow-2xs">
                <Terminal className="h-3.5 w-3.5 shrink-0 text-[#b5894c]" aria-hidden="true" />
                <span className="truncate">{ELEVOSTACK_BRAND.subTagline}</span>
              </div>
            </HeroReveal>

            <h1 className="font-sans text-[2.15rem] sm:text-5xl lg:text-[4rem] xl:text-[4.3rem] font-bold tracking-tight text-[#121316] leading-[1.06]">
              <MaskedLineReveal delay={0.76}>
                <span>Software That</span>
              </MaskedLineReveal>
              <MaskedLineReveal delay={0.86}>
                <span className="elevo-tech-gradient-text">Powers</span>{" "}
                <span>Growth.</span>
              </MaskedLineReveal>
            </h1>

            <HeroReveal delay={0.96} y={18}>
              <p className="font-mono text-[11px] sm:text-sm uppercase tracking-[0.16em] sm:tracking-[0.2em] text-stone-500">
                ElevoStack &mdash; Innovate &middot; Inspire &middot; Grow
              </p>
            </HeroReveal>

            <HeroReveal delay={1.04} y={20}>
              <p className="max-w-lg text-sm sm:text-base lg:text-lg text-stone-600 leading-relaxed">
                {ELEVOSTACK_BRAND.description}
              </p>
            </HeroReveal>

            <HeroReveal delay={1.12} y={20}>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <MagneticAction>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#121316] px-5 py-3 sm:px-7 sm:py-4 text-sm font-semibold text-[#faf9f5] shadow-lg shadow-stone-900/20 transition-all hover:bg-[#27272a] hover:scale-[1.03] active:scale-[0.98]"
                  >
                    <span>Book a Project Call</span>
                    <ArrowUpRight className="h-4 w-4 text-[#d4b079]" aria-hidden="true" />
                  </a>
                </MagneticAction>

                <MagneticAction strength={0.16}>
                  <a
                    href="#showcase"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-900/15 bg-white px-5 py-3 sm:px-6 sm:py-4 text-sm font-semibold text-[#121316] transition-all hover:border-[#b5894c] hover:shadow-md"
                  >
                    <span>Explore Our Software</span>
                    <ArrowDown className="h-4 w-4 text-stone-500" aria-hidden="true" />
                  </a>
                </MagneticAction>
              </div>
            </HeroReveal>
          </div>

          {/* Right: Responsive Unclipped Holographic Neural Brain & Orbiting Software Nodes */}
          <div className="lg:col-span-6 min-w-0">
            <ParallaxFrame offset={18}>
              <ImageReveal delay={0.8} immediate>
                <ElevoStackHeroArtwork />
              </ImageReveal>
            </ParallaxFrame>
          </div>
        </div>
      </div>

      {/* Bottom Software Engineering Stack Marquee */}
      <div
        aria-label="ElevoStack Engineering Capabilities"
        className="relative z-10 border-t border-stone-900/10 bg-white/80 backdrop-blur-sm py-3.5 sm:py-4 overflow-hidden"
      >
        <div className="elevo-marquee-track flex flex-row w-max items-center gap-8 sm:gap-10 pr-10">
          {repeatedItems.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-8 sm:gap-10 shrink-0"
            >
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-stone-700">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-[#b5894c]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
