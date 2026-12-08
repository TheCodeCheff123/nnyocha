"use client";

import Image from "next/image";
import { m, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Button } from "../Button";
import { Icon, type IconName } from "../Icons";
import { Eyebrow } from "../SectionHeading";
import { EASE, SplitText } from "../motion";

const steps: { who: string; title: string; body: string; icon: IconName; tone: string }[] = [
  { who: "Researchers", title: "Submit your work", body: "Researchers submit their work through a structured profile.", icon: "pen", tone: "bg-leaf-500 text-white" },
  { who: "Nnyocha team", title: "Review & evaluation", body: "Projects are reviewed and evaluated by our team.", icon: "shield", tone: "bg-white text-forest-900" },
  { who: "Funders", title: "Discover vetted opportunities", body: "Funders discover vetted opportunities matched to their mandate.", icon: "target", tone: "bg-ember-500 text-white" },
  { who: "Mentors", title: "Guidance throughout", body: "Mentors provide guidance throughout the research journey.", icon: "compass", tone: "bg-gold-500 text-forest-900" },
  { who: "Escrow", title: "Milestone-based funding", body: "Funds are released through a secure, milestone-based process.", icon: "lock", tone: "bg-leaf-400 text-forest-900" },
  { who: "Everyone", title: "Tracked, reported impact", body: "Outcomes are tracked and reported for every stakeholder.", icon: "trend", tone: "bg-white text-forest-900" },
];

/**
 * Desktop: the section pins to the viewport and vertical scrolling drives the
 * steps sideways. Mobile: a native swipeable, snap-scrolling row.
 */
export function HowItWorks() {
  const wrapRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 640px)");
    const measure = () => {
      setPinned(mq.matches);
      const vw = viewportRef.current?.clientWidth ?? 0;
      const tw = trackRef.current?.scrollWidth ?? 0;
      setDistance(Math.max(0, tw - vw));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length * 1.05))));
  });

  return (
    <section
      ref={wrapRef}
      aria-labelledby="how-title"
      className="relative px-3 sm:px-5"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div
        className={`relative overflow-hidden rounded-[28px] bg-forest-900 text-white sm:rounded-[40px] ${
          pinned ? "sticky top-3 flex h-[calc(100svh-24px)] flex-col" : ""
        }`}
      >
        <div aria-hidden className="grid-lines absolute inset-0" />
        <div aria-hidden className="absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full bg-leaf-500/20 blur-[120px]" />

        {/* Header row */}
        <div className="relative mx-auto flex w-full max-w-[1320px] flex-wrap items-end justify-between gap-6 px-6 pt-16 sm:px-10 lg:px-14 lg:pt-[clamp(5.5rem,13vh,8.5rem)]">
          <div className="max-w-2xl">
            <Eyebrow light>How it Works</Eyebrow>
            <h2 id="how-title" className="font-display mt-3 text-[clamp(2.1rem,4.2vw,3.5rem)]">
              <SplitText text="From submission to measurable impact" inView />
            </h2>
          </div>
          <div className="hidden items-center gap-4 lg:flex" aria-hidden>
            <span className="font-display text-5xl tabular-nums text-leaf-400">
              {String(active + 1).padStart(2, "0")}
            </span>
            <span className="text-sm text-white/50">/ {String(steps.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* Track */}
        <div
          ref={viewportRef}
          className={`relative mt-10 flex-1 ${
            pinned ? "overflow-hidden" : "-mb-2 overflow-x-auto pb-2 [scrollbar-width:none] snap-x snap-mandatory"
          } lg:mt-[clamp(1.5rem,5vh,3.5rem)]`}
        >
          <m.div
            ref={trackRef}
            style={pinned ? { x } : undefined}
            className="relative flex h-full w-max items-stretch gap-5 px-6 pb-14 sm:px-10 lg:gap-6 lg:px-14 lg:pb-[clamp(2rem,8vh,4.5rem)]"
          >
            {/* Dashed connector running behind the cards */}
            <span
              aria-hidden
              className="pointer-events-none absolute left-14 right-14 top-[54px] border-t-2 border-dashed border-white/15"
            />

            {/* Intro / image card */}
            <div className="relative w-[82vw] shrink-0 snap-start overflow-hidden rounded-[26px] sm:w-[420px] lg:w-[460px]">
              <Image
                src="/images/lab-notes.webp"
                alt="A researcher recording results in a plant biology laboratory"
                fill
                sizes="(min-width: 1024px) 460px, 82vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-transparent" />
              <div className="relative flex h-full min-h-[360px] flex-col justify-end p-7">
                <p className="max-w-xs text-[15.5px] leading-relaxed text-white/85">
                  One connected journey for researchers, funders and mentors, with every step structured, verified and
                  tracked.
                </p>
                <p className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-leaf-400">
                  <span className="hidden lg:inline">Scroll to follow the journey</span>
                  <span className="lg:hidden">Swipe to follow the journey</span>
                  <m.span
                    aria-hidden
                    animate={{ x: [0, 6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                  >
                    →
                  </m.span>
                </p>
              </div>
            </div>

            {/* Steps */}
            <ol className="contents">
              {steps.map((s, i) => {
                const isActive = pinned ? i <= active : true;
                return (
                  <m.li
                    key={s.title}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: pinned ? 0 : i * 0.05, ease: EASE }}
                    className={`group relative flex w-[74vw] shrink-0 snap-start flex-col rounded-[26px] p-7 ring-1 transition-[background-color,box-shadow] duration-500 sm:w-[320px] lg:w-[330px] ${
                      isActive ? "bg-white/[0.08] ring-white/15" : "bg-white/[0.03] ring-white/5"
                    } ${pinned && i === active ? "shadow-[0_30px_80px_-30px_rgba(127,189,87,0.45)] ring-leaf-400/40" : ""}`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`relative z-10 grid h-14 w-14 place-items-center rounded-2xl shadow-[0_0_0_6px_#172d0d] transition-transform duration-500 group-hover:rotate-[-8deg] ${s.tone}`}
                      >
                        <Icon name={s.icon} className="h-6 w-6" />
                      </span>
                      <span
                        aria-hidden
                        className={`font-display text-[64px] leading-none transition-colors duration-500 ${
                          isActive ? "text-white/20" : "text-white/[0.06]"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="mt-auto pt-16">
                      <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-leaf-400">
                        {s.who}
                      </span>
                      <h3 className="mt-4 text-[1.35rem] font-semibold leading-snug tracking-tight">{s.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-white/70">{s.body}</p>
                    </div>
                  </m.li>
                );
              })}
            </ol>

            {/* Closing CTA card */}
            <div className="relative flex w-[74vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[26px] bg-leaf-500 p-7 text-forest-950 sm:w-[320px] lg:w-[340px]">
              <Image src="/images/logo-mark.png" alt="" width={324} height={576} className="h-14 w-auto self-start" />
              <div>
                <p className="font-display text-3xl leading-tight">Ready to start your journey?</p>
                <div className="mt-6 flex flex-col gap-2.5">
                  <Button href={site.bookingUrl} variant="ink" arrow className="w-full">
                    Book a call
                  </Button>
                  <Button href="/researchers#waitlist" variant="white" className="w-full">
                    Submit a research
                  </Button>
                </div>
              </div>
            </div>
          </m.div>
        </div>

        {/* Progress bar (desktop) */}
        {pinned ? (
          <div aria-hidden className="absolute inset-x-14 bottom-6 h-[3px] overflow-hidden rounded-full bg-white/10">
            <m.div style={{ width: bar }} className="h-full rounded-full bg-gradient-to-r from-leaf-400 via-gold-500 to-ember-500" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
