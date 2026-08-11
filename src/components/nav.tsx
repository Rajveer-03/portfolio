"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 16);
  });

  useEffect(() => {
    if (!open) return;

    // html is the scroll container (globals.css sets overflow-x on it), so
    // locking body alone leaves the page scrollable behind the menu.
    const root = document.documentElement;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      root.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          open || scrolled
            ? "border-b border-border bg-background/72 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-accent"
          style={{ scaleX: scrollYProgress }}
        />
        <nav className="flex w-full items-center justify-between gap-6 px-5 py-4 sm:px-8 md:px-12 lg:px-16">
          <a href="#about" className="text-sm font-semibold tracking-tight" onClick={() => setOpen(false)}>
            Rajveer Singh
          </a>
          <div className="flex items-center gap-3 sm:gap-5 lg:gap-8">
            <ul className="hidden items-center gap-6 text-[13px] text-muted md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ThemeToggle />
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface md:hidden"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute inset-x-0 top-0 h-px bg-foreground transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`}
                />
                <span
                  className={`absolute inset-x-0 bottom-0 h-px bg-foreground transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Kept outside <header> so its backdrop-filter does not become the
          containing block for this fixed panel. */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background md:hidden"
          >
            <ul className="flex h-full flex-col justify-start overflow-y-auto px-5 pt-[73px] pb-12 sm:px-8">
              {links.map((link, index) => (
                <li key={link.href} className="border-t border-border">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="font-display text-4xl tracking-tight">{link.label}</span>
                    <span className="font-mono text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
