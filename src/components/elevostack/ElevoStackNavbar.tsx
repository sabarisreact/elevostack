"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ElevoStackLogo } from "@/components/elevostack/ElevoStackLogo";
import { ScrollProgressBar } from "@/components/elevostack/ElevoStackMotion";
import { ELEVOSTACK_BRAND, ELEVOSTACK_NAV_LINKS } from "@/data/elevostack";

export function ElevoStackNavbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 24;
    if (next !== scrolled) setScrolled(next);
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMenu = false
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();

    if (closeMenu) {
      setMobileOpen(false);
    }

    const scrollToTarget = () => {
      if (href === "#top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", href);
        return;
      }

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      const headerOffset = window.innerWidth >= 640 ? 84 : 74;
      const startY = window.scrollY;
      const targetY = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - headerOffset
      );
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduced || Math.abs(targetY - startY) < 2) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        window.history.replaceState(null, "", href);
        return;
      }

      const duration = 520;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const currentTarget = Math.max(
          0,
          target.getBoundingClientRect().top + window.scrollY - headerOffset
        );
        window.scrollTo({
          top: startY + (currentTarget - startY) * eased,
          behavior: "instant",
        });
        if (elapsed < 1) {
          requestAnimationFrame(step);
        } else {
          window.scrollTo({ top: currentTarget, behavior: "instant" });
        }
      };

      requestAnimationFrame(step);
      window.history.replaceState(null, "", href);
    };

    if (closeMenu) {
      requestAnimationFrame(() => {
        scrollToTarget();
      });
    } else {
      scrollToTarget();
    }
  };

  const hasHeaderSurface = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        hasHeaderSurface
          ? "bg-[#faf9f5]/95 backdrop-blur-xl border-b border-stone-900/10 py-3 shadow-xs"
          : "bg-transparent py-3.5 sm:py-4"
      }`}
    >
      <ScrollProgressBar />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top", true)}
          className="group inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b5894c] rounded"
          aria-label={`${ELEVOSTACK_BRAND.name} — ${ELEVOSTACK_BRAND.tagline}`}
        >
          <ElevoStackLogo tone="dark" size="md" showTagline />
        </a>

        <nav
          aria-label="Primary Section Navigation"
          className="hidden md:flex items-center gap-7"
        >
          {ELEVOSTACK_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative text-sm font-medium text-stone-700 hover:text-[#121316] transition-colors py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#b5894c] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#121316] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#faf9f5] shadow-md shadow-stone-900/15 transition-all hover:bg-[#27272a] hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#d4b079]" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="md:hidden rounded-full p-2 text-[#121316] hover:bg-stone-900/5"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile Navigation"
            className="md:hidden mx-4 mt-3 rounded-2xl border border-stone-900/10 bg-[#faf9f5]/98 backdrop-blur-xl p-5 shadow-xl space-y-2.5"
          >
            {ELEVOSTACK_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, true)}
                className="block py-2 text-base font-medium text-[#121316] border-b border-stone-200/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact", true)}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#121316] px-5 py-3 text-sm font-semibold text-[#faf9f5]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4 text-[#d4b079]" aria-hidden="true" />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
