"use client";

import Image from "next/image";
import { m, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { site } from "@/lib/site";
import { Button } from "../Button";
import { EASE, SplitText } from "../motion";

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const collageY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  // Subtle pointer-follow tilt on the collage.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

  return (
    <section ref={ref} aria-labelledby="hero-title" className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div
        className="hero-surface relative overflow-hidden rounded-[28px] sm:rounded-[40px]"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
      >
        <div aria-hidden className="grid-lines absolute inset-0" />
        <m.div
          aria-hidden
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: EASE }}
          className="absolute -bottom-40 -right-24 h-[520px] w-[520px] rounded-full bg-leaf-500/30 blur-[120px]"
        />

        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-6 pt-32 pb-16 sm:px-10 sm:pt-40 lg:min-h-[760px] lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-14 lg:pt-36 lg:pb-20">
          <m.div style={{ y: textY, opacity: fade }}>
            <m.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white/85 ring-1 ring-white/15 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember-500 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ember-500" />
              </span>
              {site.tagline}
            </m.p>
            <h1
              id="hero-title"
              className="font-display max-w-[13ch] text-[clamp(2.6rem,6vw,4.4rem)] text-white"
            >
              <SplitText text="We connect research with funding & support" delay={0.25} stagger={0.07} />
            </h1>
            <m.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
              className="mt-6 max-w-[34rem] text-[15px] leading-relaxed text-white/80 sm:text-base"
            >
              NNYOCHA is Africa&rsquo;s trusted research infrastructure, connecting researchers,
              funders, mentors, and institutions to accelerate discovery, funding,
              commercialization, and measurable impact.
            </m.p>
            <m.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
              className="mt-9 flex flex-wrap gap-3 sm:gap-4"
            >
              <Button href={site.bookingUrl} variant="ember" size="lg" className="min-w-[200px]">
                Book a call
              </Button>
              <Button href="/researchers#waitlist" variant="leaf" size="lg" className="min-w-[200px]">
                Submit a research
              </Button>
            </m.div>
          </m.div>

          <m.div style={{ y: collageY }} className="relative mx-auto w-full max-w-[520px] [perspective:1200px]">
            <m.div
              aria-hidden
              initial={{ opacity: 0, rotate: -40, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
              className="absolute inset-[6%] rounded-full border border-dashed border-white/20"
            />
            <m.div
              initial={{ opacity: 0, scale: 0.85, rotate: 8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.4, delay: 0.35, ease: EASE }}
              style={{ rotateX: rx, rotateY: ry }}
              className="relative"
            >
              <m.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/images/hero-collage.webp"
                  alt="African researchers at work: a scientist taking field notes, a researcher reviewing data, a lab scientist holding a test tube, and an engineer with a laptop"
                  width={1061}
                  height={1061}
                  preload
                  sizes="(min-width: 1024px) 520px, 90vw"
                  className="h-auto w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.35)]"
                />
              </m.div>
            </m.div>

            <FloatingChip className="left-[-4%] top-[42%] sm:left-[-8%]" delay={1.2} dot="bg-leaf-500">
              Vetted research
            </FloatingChip>
            <FloatingChip className="bottom-[6%] right-[-2%]" delay={1.4} dot="bg-ember-500">
              Milestone-based funding
            </FloatingChip>
          </m.div>
        </div>
      </div>
    </section>
  );
}

function FloatingChip({
  children,
  className,
  delay,
  dot,
}: {
  children: string;
  className: string;
  delay: number;
  dot: string;
}) {
  return (
    <m.div
      aria-hidden
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={`absolute ${className}`}
    >
      <m.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
        className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-forest-900 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.45)]"
      >
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        {children}
      </m.div>
    </m.div>
  );
}
