"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

function subscribePointer(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function isFinePointer(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

export function ElevoStackCursor() {
  const reduced = useReducedMotion();
  const fine = useSyncExternalStore(subscribePointer, isFinePointer, () => false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 300, damping: 28, mass: 0.45 });
  const ringY = useSpring(y, { stiffness: 300, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (reduced || !fine) return;

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible((prev) => (prev ? prev : true));

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, select, textarea")
      );
      setHovered((prev) => (prev === interactive ? prev : interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced, fine, x, y]);

  if (reduced || !fine || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]">
      <motion.div
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: hovered ? 1.55 : 1,
          borderColor: hovered ? "rgba(181, 137, 76, 0.85)" : "rgba(18, 19, 22, 0.28)",
          backgroundColor: hovered ? "rgba(181, 137, 76, 0.08)" : "rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border will-change-transform"
      />
      <motion.div
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: hovered ? 0.6 : 1 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#121316] will-change-transform"
      />
    </div>
  );
}
