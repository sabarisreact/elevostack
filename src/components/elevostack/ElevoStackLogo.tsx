"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

interface ElevoStackLogoProps {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  showTagline?: boolean;
}

/**
 * Custom architectural layered-stack SVG emblem and wordmark designed for ElevoStack.
 */
export function ElevoStackLogo({
  tone = "dark",
  size = "md",
  animated = false,
  showTagline = false,
}: ElevoStackLogoProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `elevoLogoGold-${uid}`;
  const reduced = useReducedMotion();
  const shouldAnimate = animated && !reduced;

  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
  } as const;

  const textSizes = {
    sm: "text-lg",
    md: "text-xl sm:text-[1.4rem]",
    lg: "text-3xl sm:text-4xl",
  } as const;

  const strokePrimary = tone === "dark" ? "#121316" : "#faf9f5";
  const textPrimary = tone === "dark" ? "text-[#121316]" : "text-[#faf9f5]";
  const stackAccent = tone === "dark" ? "text-[#9a6f35]" : "text-[#e5c896]";
  const taglineColor = tone === "dark" ? "text-stone-500" : "text-[#d4b079]";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={`${iconSizes[size]} shrink-0`}
      >
        <defs>
          <linearGradient id={gradId} x1="8" y1="6" x2="40" y2="34" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e5c896" />
            <stop offset="55%" stopColor="#b5894c" />
            <stop offset="100%" stopColor="#8a6534" />
          </linearGradient>
        </defs>

        <motion.path
          d="M11.5 32.5 L24 39.5 L36.5 32.5"
          stroke={strokePrimary}
          strokeOpacity="0.4"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.path
          d="M9.5 25.5 L24 33.5 L38.5 25.5"
          stroke={strokePrimary}
          strokeOpacity="0.88"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.path
          d="M8 17.5 L24 8.5 L40 17.5 L24 26.5 Z"
          fill={`url(#${gradId})`}
          fillOpacity="0.18"
          stroke={`url(#${gradId})`}
          strokeWidth="2.4"
          strokeLinejoin="round"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0, y: 4 } : false}
          animate={shouldAnimate ? { pathLength: 1, opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.path
          d="M19.5 18 L24 13.5 L28.5 18"
          stroke={strokePrimary}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
          animate={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.circle
          cx="24"
          cy="19.8"
          r="2.2"
          fill="#b5894c"
          animate={
            reduced
              ? undefined
              : { r: [2.2, 2.9, 2.2], opacity: [0.85, 1, 0.85] }
          }
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      <span className="inline-flex flex-col leading-none">
        <span className={`font-sans ${textSizes[size]} font-bold tracking-tight ${textPrimary}`}>
          Elevo<span className={stackAccent}>Stack</span>
        </span>
        {showTagline && (
          <span
            className={`hidden sm:inline-block mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] ${taglineColor}`}
          >
            Innovate &middot; Inspire &middot; Grow
          </span>
        )}
      </span>
    </span>
  );
}
