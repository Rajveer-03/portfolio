"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/lib/data";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.35, 1]);

  return (
    <footer ref={ref} className="relative w-full overflow-hidden border-t border-border">
      <motion.div style={{ y, opacity }} className="px-5 py-16 sm:px-8 md:px-12 lg:px-16 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">Available for conversations</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-5 block font-display text-[clamp(2.4rem,8vw,6.5rem)] leading-[0.86] tracking-[-0.04em] transition-colors hover:text-accent"
        >
          Let&apos;s talk
        </a>
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <div className="flex gap-5">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              GitHub
            </a>
            <a href={profile.medium} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              Medium
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
