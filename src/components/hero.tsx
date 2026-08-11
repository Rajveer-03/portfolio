"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState, type MouseEvent } from "react";
import { profile } from "@/lib/data";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const orbOneY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -160]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, reduce ? 1 : 0]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08]);
  const ruleScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.86]);

  const onMove = (event: MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(((event.clientX - rect.left) / rect.width - 0.5) * 24);
    mouseY.set(((event.clientY - rect.top) / rect.height - 0.5) * 16);
  };

  return (
    <section
      id="about"
      ref={ref}
      onMouseMove={onMove}
      className="relative min-h-[100svh] w-full overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        style={{ y: orbOneY, x: springX }}
        className="pointer-events-none absolute -top-32 left-[-12%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,var(--accent-soft),transparent_68%)] blur-2xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ y: orbTwoY, x: springY }}
        className="pointer-events-none absolute top-[20%] right-[-18%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(14,14,14,0.08),transparent_70%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(243,240,234,0.08),transparent_70%)]"
      />

      <div className="relative grid min-h-[100svh] lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="flex flex-col justify-end px-5 pb-16 pt-28 sm:px-8 md:px-12 lg:px-16 lg:pb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.28em] text-muted"
          >
            <span>{profile.title}</span>
            <span>{profile.location}</span>
          </motion.div>

          <motion.div style={{ scaleX: ruleScale }} className="origin-left border-t border-border" />

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[clamp(4.2rem,14vw,11rem)] leading-[0.78] tracking-[-0.045em]"
          >
            Rajveer
            <br />
            <span className="italic">Singh</span>
          </motion.h1>

          <motion.div style={{ scaleX: ruleScale }} className="origin-left mt-8 border-t border-border" />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap gap-3 text-sm"
          >
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-inverse px-5 py-2.5 font-medium text-inverse-fg transition-transform hover:-translate-y-0.5"
            >
              Email me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border bg-surface px-5 py-2.5 font-medium transition-transform hover:-translate-y-0.5"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border bg-surface px-5 py-2.5 font-medium transition-transform hover:-translate-y-0.5"
            >
              GitHub
            </a>
            <a
              href={profile.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-border bg-surface px-5 py-2.5 font-medium transition-transform hover:-translate-y-0.5"
            >
              Medium
            </a>
          </motion.div>
        </motion.div>

        <aside className="relative flex items-center justify-center border-t border-border px-5 py-12 sm:px-8 md:px-10 lg:min-h-full lg:border-t-0 lg:border-l lg:px-12 lg:py-28">
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="theme-surface w-full max-w-[22rem] overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_80px_-32px_rgba(0,0,0,0.35)]"
          >
            <div className="flex items-center gap-3 border-b border-border px-3.5 py-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </span>
              <p className="truncate font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                portrait.jpg
              </p>
            </div>
            <div className="relative aspect-square">
              {imgFailed ? (
                <div className="flex h-full items-end bg-surface-2 px-6 py-6">
                  <p className="font-display text-6xl italic text-foreground/20">RS</p>
                </div>
              ) : (
                <Image
                  src="/images/profile.jpg"
                  alt={`Portrait of ${profile.name}`}
                  fill
                  sizes="352px"
                  priority
                  onError={() => setImgFailed(true)}
                  className="object-cover object-[center_12%]"
                />
              )}
            </div>
            <div className="flex items-start justify-between gap-4 px-4 py-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">Portrait</p>
                <p className="mt-1 text-sm font-medium">{profile.name}</p>
              </div>
              <div className="text-right font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                <p>Pocket FM</p>
                <p className="mt-1">{profile.location} · 2025 —</p>
              </div>
            </div>
          </motion.div>
        </aside>
      </div>
    </section>
  );
}
