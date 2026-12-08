"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/site";
import { EASE } from "./motion";

export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  // Close the mobile menu on route change.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <m.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
      className={`fixed inset-x-0 z-50 px-6 transition-[top] duration-500 ease-out-expo sm:px-10 lg:px-14 ${
        scrolled ? "top-3" : "top-6 sm:top-9"
      }`}
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex h-16 max-w-[1240px] items-center justify-between rounded-full bg-white/95 pl-6 pr-3 backdrop-blur-xl transition-shadow duration-500 sm:h-[72px] sm:pl-8 sm:pr-4 ${
          scrolled
            ? "shadow-[0_18px_50px_-20px_rgba(15,31,8,0.45)] ring-1 ring-black/5"
            : "shadow-[0_8px_30px_-18px_rgba(0,0,0,0.35)]"
        }`}
      >
        <Link href="/" aria-label="Nnyocha home" className="shrink-0">
          <Image
            src="/images/logo.png"
            alt="Nnyocha"
            width={282}
            height={64}
            preload
            className="h-7 w-auto sm:h-8"
          />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className="relative block rounded-full px-4 py-2 text-[13.5px] font-medium text-ink/80 transition-colors hover:text-ink"
              >
                {isActive(l.href) ? (
                  <m.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-leaf-100"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{l.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative grid h-11 w-11 place-items-center rounded-full bg-forest-900 text-white md:hidden"
        >
          <span className="sr-only">Menu</span>
          <m.span
            animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
            className="absolute h-[2px] w-5 rounded bg-current"
          />
          <m.span
            animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
            className="absolute h-[2px] w-5 rounded bg-current"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="mx-auto mt-3 max-w-[1240px] origin-top overflow-hidden rounded-3xl bg-white p-3 shadow-[0_30px_60px_-25px_rgba(15,31,8,0.5)] md:hidden"
          >
            <ul className="grid">
              {navLinks.map((l, i) => (
                <m.li
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05, duration: 0.4 }}
                >
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-lg ${
                      isActive(l.href) ? "bg-leaf-100 text-forest-900" : "text-ink"
                    }`}
                  >
                    {l.label}
                    <span aria-hidden className="text-leaf-500">→</span>
                  </Link>
                </m.li>
              ))}
            </ul>
          </m.div>
        ) : null}
      </AnimatePresence>
    </m.header>
  );
}
