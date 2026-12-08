"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { Icon } from "../Icons";
import { SectionHeading } from "../SectionHeading";
import { EASE } from "../motion";

const rows = [
  { other: "Lists grants", ours: "Matches projects with funders" },
  { other: "Stores publications", ours: "Integrated mentor network" },
  { other: "Stops at the application", ours: "Built-in monitoring and evaluation" },
  { other: "Ends at publication", ours: "Supports commercialization" },
  { other: "Single-stage, fragmented tools", ours: "End-to-end research lifecycle" },
  { other: "Manual keyword search", ours: "AI-powered discovery" },
];

export function WhyDifferent() {
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden px-6 py-20 sm:py-28">
      <span
        aria-hidden
        className="font-display pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 select-none text-[34vw] leading-none text-leaf-50 lg:text-[22rem]"
      >
        VS
      </span>
      <div className="relative mx-auto max-w-[1140px]">
        <SectionHeading
          id="why-title"
          eyebrow="Why Nnyocha is Different"
          title="Not a directory. An ecosystem."
          intro="Unlike grant directories or research databases, NNYOCHA connects every stakeholder in one trusted ecosystem."
          align="center"
        />

        <div className="relative mt-16 grid items-center gap-6 lg:grid-cols-[1fr_auto_1.15fr] lg:gap-0">
          {/* Other platforms */}
          <m.div
            initial={{ opacity: 0, x: -50, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: -1.5 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: EASE }}
            className="rounded-[26px] bg-[#f4f5f2] p-7 ring-1 ring-line sm:p-9 lg:mr-[-18px]"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold tracking-tight text-ink/70">Other Platforms</h3>
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-mute ring-1 ring-line">
                Status quo
              </span>
            </div>
            <ul className="mt-7 space-y-3">
              {rows.map((r) => (
                <li key={r.other} className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3.5 text-[15px] text-mute">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e6e8e3] text-mute">
                    <Icon name="x" className="h-3.5 w-3.5" />
                  </span>
                  <span className="line-through decoration-mute/30">{r.other}</span>
                </li>
              ))}
            </ul>
          </m.div>

          {/* VS badge */}
          <m.div
            initial={{ scale: 0, rotate: -120 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.3 }}
            className="relative z-20 mx-auto -my-10 grid h-20 w-20 place-items-center rounded-full bg-ember-500 text-white shadow-[0_0_0_8px_#fff,0_20px_40px_-10px_rgba(255,92,0,0.6)] lg:my-0"
          >
            <span className="font-display text-xl">VS</span>
          </m.div>

          {/* Nnyocha */}
          <m.div
            initial={{ opacity: 0, x: 50, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: EASE, delay: 0.1 }}
            className="relative overflow-hidden rounded-[30px] bg-forest-800 p-7 text-white shadow-[0_50px_90px_-40px_rgba(15,31,8,0.75)] sm:p-10 lg:ml-[-18px]"
          >
            <div aria-hidden className="grid-lines absolute inset-0 opacity-70" />
            <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-leaf-500/30 blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white">
                    <Image src="/images/logo-mark.png" alt="" width={324} height={576} className="h-7 w-auto" />
                  </span>
                  <h3 className="font-display text-2xl">Nnyocha</h3>
                </div>
                <m.span
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-full bg-gold-500 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-forest-900"
                >
                  Best choice
                </m.span>
              </div>
              <m.ul
                className="mt-7 space-y-3"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ staggerChildren: 0.09, delayChildren: 0.4 }}
              >
                {rows.map((r) => (
                  <m.li
                    key={r.ours}
                    variants={{
                      hidden: { opacity: 0, x: 24 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
                    }}
                    className="group flex items-center gap-3 rounded-2xl bg-white/[0.07] px-4 py-3.5 text-[15.5px] font-medium ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.12]"
                  >
                    <m.span
                      variants={{
                        hidden: { scale: 0 },
                        show: { scale: 1, transition: { type: "spring", stiffness: 300, damping: 14 } },
                      }}
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf-500"
                    >
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                        <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </m.span>
                    {r.ours}
                  </m.li>
                ))}
              </m.ul>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
