"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Fades and lifts its children into view once, as they scroll in.
 * With reduced motion on, children render in place with no animation.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

/** Thin accent bar across the top of the page showing how far the reader has scrolled. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-(--p-accent)"
      style={{ scaleX }}
    />
  );
}

/**
 * Vertical line behind the "How it works" steps that fills with the accent
 * colour as the reader scrolls through them.
 */
export function FlowLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative">
      {/* Track + fill sit behind the step icons (centre of a 56px / 64px tile). */}
      <div aria-hidden="true" className="absolute bottom-7 left-7 top-7 w-px -translate-x-1/2 bg-(--p-border) sm:left-8" />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-7 left-7 top-7 w-px -translate-x-1/2 origin-top bg-gradient-to-b from-(--p-accent) to-(--p-glow) sm:left-8"
        style={{ scaleY: reduce ? 1 : scaleY }}
      />
      {children}
    </div>
  );
}
