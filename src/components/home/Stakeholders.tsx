"use client";

import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { site } from "@/lib/site";
import { Button } from "../Button";
import { SectionHeading } from "../SectionHeading";
import { EASE } from "../motion";

const cards = [
  {
    role: "Funder",
    subtitle: "Everything you need to fund Confidently",
    items: [
      "Due diligence support",
      "Research verification",
      "Escrow & milestone disbursement",
      "Compliance support",
      "IP governance",
      "Reporting dashboards",
      "Research matching",
      "Portfolio insights",
    ],
    cta: { label: "Book a Call", href: site.bookingUrl, variant: "ember" as const },
    more: "/funders",
    accent: "bg-ember-500",
  },
  {
    role: "Researcher",
    subtitle: "Everything you need to move your research forward",
    items: [
      "Funding Opportunities",
      "Research Visibility",
      "Mentorship",
      "Institutional Connections",
      "Career Development",
      "Research community",
    ],
    cta: { label: "Submit a Research", href: "/researchers#waitlist", variant: "leaf" as const },
    more: "/researchers",
    accent: "bg-leaf-500",
  },
  {
    role: "Mentors",
    subtitle: "Every Contribution Matters",
    items: [
      "Review research proposals",
      "Provide technical guidance",
      "Support funding readiness",
      "Connect researchers to your network",
      "Coach presentation and pitching skills",
      "Support commercialization pathways",
      "Share industry insights",
    ],
    cta: { label: "Become a Mentor", href: "/mentors#mentor-waitlist", variant: "ink" as const },
    more: "/mentors",
    accent: "bg-ink",
  },
];

export function Stakeholders() {
  return (
    <section aria-labelledby="platform-title" className="px-6 pt-10 pb-20 sm:pb-28">
      <SectionHeading
        id="platform-title"
        eyebrow="How we solved the gap"
        title="One Platform for every stakeholder"
        intro="Researchers struggle to find funding. Funders struggle to find credible research. Nnyocha connects them through a trusted platform built for discovery, funding, and measurable impact."
        align="center"
      />

      <div className="relative mx-auto mt-14 max-w-[1180px]">
        <Hub />

        {/* Connector lines from the hub down to each card (desktop) */}
        <svg
          aria-hidden
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-[70px] hidden h-[80px] w-full lg:block"
        >
          <m.path
            d="M500 40 H166 V100 M500 40 H834 V100"
            fill="none"
            stroke="#9cc47c"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
          />
        </svg>

        <div className="relative mt-8 grid gap-6 lg:-mt-[30px] lg:grid-cols-3">
          {cards.map((c, i) => (
            <m.article
              key={c.role}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: 0.12 * i, ease: EASE }}
              whileHover={{ y: -10 }}
              className={`group relative flex flex-col rounded-[22px] bg-white p-7 ring-1 ring-line shadow-[0_30px_70px_-40px_rgba(15,31,8,0.45)] transition-shadow duration-500 hover:shadow-[0_40px_80px_-35px_rgba(15,31,8,0.55)] ${
                i === 1 ? "lg:pt-12" : ""
              }`}
            >
              <span aria-hidden className={`absolute inset-x-7 top-0 h-1 origin-left scale-x-0 rounded-b-full transition-transform duration-500 ease-out-expo group-hover:scale-x-100 ${c.accent}`} />
              <h3 className="font-display text-2xl">{c.role}</h3>
              <p className="mt-1.5 text-[13px] font-medium text-mute">{c.subtitle}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {c.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14.5px] text-ink/85">
                    <svg aria-hidden viewBox="0 0 16 16" className="mt-1 h-3.5 w-3.5 shrink-0 text-leaf-500">
                      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-2">
                <Button href={c.cta.href} variant={c.cta.variant} className="w-full">
                  {c.cta.label}
                </Button>
                <Link
                  href={c.more}
                  className="group/link inline-flex h-11 items-center justify-center gap-1.5 text-sm font-semibold text-ink"
                  aria-label={`Learn more about Nnyocha for ${c.role.toLowerCase()}`}
                >
                  Learn More
                  <span aria-hidden className="transition-transform duration-300 group-hover/link:translate-x-1">→</span>
                </Link>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hub() {
  return (
    <div className="relative z-10 mx-auto grid h-[150px] w-[150px] place-items-center sm:h-[180px] sm:w-[180px]">
      {[0, 1, 2].map((i) => (
        <m.span
          key={i}
          aria-hidden
          className="absolute rounded-full"
          style={{
            inset: `${i * 14}%`,
            background: ["#e9f2e0", "#c9ddb5", "#8fbf6a"][i],
          }}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.15 * (2 - i), ease: EASE }}
        />
      ))}
      <m.span
        aria-hidden
        className="absolute inset-0 rounded-full border-2 border-leaf-400"
        animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
      />
      <m.div
        initial={{ scale: 0, rotate: -90 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.5 }}
        className="relative grid h-[42%] w-[42%] place-items-center rounded-full bg-forest-600 shadow-[inset_0_-6px_16px_rgba(0,0,0,0.25)]"
      >
        <Image src="/images/logo-mark.png" alt="" width={324} height={576} className="h-8 w-auto sm:h-10" />
      </m.div>
    </div>
  );
}
