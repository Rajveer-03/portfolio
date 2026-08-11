"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/reveal";

export function Section({
  id,
  index,
  title,
  eyebrow,
  children,
}: {
  id: string;
  index: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const ghostX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -100]);
  const ghostY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -40]);

  return (
    <section id={id} ref={ref} className="relative w-full scroll-mt-20">
      <header className="relative overflow-hidden border-y border-border">
        <motion.p
          aria-hidden="true"
          style={{ x: ghostX, y: ghostY }}
          className="pointer-events-none absolute top-1/2 right-[-6vw] -translate-y-1/2 select-none font-display text-[clamp(6rem,22vw,16rem)] leading-none text-foreground/[0.045]"
        >
          {title}
        </motion.p>

        <div className="relative w-full px-5 py-7 sm:px-8 sm:py-9 md:px-12 lg:px-16">
          <div className="mb-5 flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.28em] text-muted">{index}</span>
            <span className="h-px flex-1 bg-border" />
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
              {eyebrow ?? title}
            </span>
          </div>
          <h2 className="font-display text-[clamp(3.1rem,12vw,9.5rem)] leading-[0.8] tracking-[-0.045em]">
            {title}
          </h2>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24 md:px-12">
        <Reveal>{children}</Reveal>
      </div>
    </section>
  );
}
