"use client";

import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { site } from "@/lib/site";
import { Button } from "./Button";
import { Icon, type IconName } from "./Icons";
import { EASE, SplitText } from "./motion";

/* ---------------------------------------------------------------- shared */

function FadeUp({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

function Pill({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
        dark ? "bg-white/10 text-white ring-1 ring-white/20 backdrop-blur" : "bg-leaf-100 text-forest-700"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-ember-500" />
      {children}
    </span>
  );
}

function Floating({
  children,
  className,
  delay = 0,
  amp = 8,
}: {
  children: ReactNode;
  className: string;
  delay?: number;
  amp?: number;
}) {
  return (
    <m.div
      aria-hidden
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={`absolute z-10 ${className}`}
    >
      <m.div animate={{ y: [0, -amp, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}>
        {children}
      </m.div>
    </m.div>
  );
}

function Chip({ icon, children, tone }: { icon: IconName; children: ReactNode; tone: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl bg-white py-2.5 pl-2.5 pr-4 text-[13px] font-semibold text-forest-900 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.45)]">
      <span className={`grid h-8 w-8 place-items-center rounded-xl ${tone}`}>
        <Icon name={icon} className="h-4 w-4" />
      </span>
      {children}
    </div>
  );
}

/* ---------------------------------------------------------------- About: editorial */

export function AboutHero() {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden px-6 pt-36 pb-16 sm:pt-44 sm:pb-24">
      <div aria-hidden className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-leaf-100 blur-[100px]" />
      <div className="relative mx-auto max-w-[1240px]">
        <FadeUp delay={0.1}>
          <Pill>About Nnyocha</Pill>
        </FadeUp>
        <h1 id="page-title" className="font-display mt-6 max-w-[17ch] text-[clamp(2.6rem,6.6vw,5.6rem)] text-ink">
          <SplitText text="Building the infrastructure" delay={0.2} />{" "}
          <m.span
            aria-hidden
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: EASE }}
            className="relative mx-1 inline-block h-[0.82em] overflow-hidden rounded-full align-[-0.08em]"
          >
            <span className="relative block h-full w-[2.2em]">
              <Image src="/images/scientist-plant.webp" alt="" fill sizes="200px" className="object-cover object-[60%_35%]" preload />
            </span>
          </m.span>{" "}
          <SplitText text="African research has always needed." delay={0.45} />
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <FadeUp delay={0.8}>
            <p className="max-w-xl text-[16px] leading-relaxed text-mute sm:text-[17px]">
              Nnyocha connects researchers, funders, mentors, and institutions through a trusted platform making it
              easier for great African research to be discovered, supported, and scaled.
            </p>
          </FadeUp>
          <FadeUp delay={0.9} className="flex flex-wrap gap-3">
            <Button href={site.bookingUrl} variant="ember" size="lg" arrow>
              Book a call
            </Button>
            <Button href="/researchers#waitlist" variant="ink" size="lg">
              Submit a research
            </Button>
          </FadeUp>
        </div>

        {/* Bento */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-[1.4fr_1fr_1fr] lg:grid-rows-[260px_260px]">
          <m.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.5, ease: EASE }}
            className="relative aspect-[4/3] overflow-hidden rounded-[28px] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:aspect-auto"
          >
            <Image
              src="/images/scientist-plant.webp"
              alt="A plant scientist examining a seedling in a laboratory"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 max-w-sm text-lg font-semibold leading-snug text-white">
              Exceptional research happens across Africa every day.
            </p>
          </m.div>
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.65, ease: EASE }}
            className="relative aspect-[4/3] overflow-hidden rounded-[28px] lg:aspect-auto"
          >
            <Image src="/images/field-researcher.webp" alt="A field researcher taking notes outdoors" fill sizes="(min-width: 1024px) 360px, 50vw" className="object-cover" />
          </m.div>
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease: EASE }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gold-500 p-7 text-forest-900"
          >
            <Icon name="sprout" className="h-9 w-9" />
            <p className="font-display text-2xl leading-tight">Discovery. Funding. Mentorship. Impact.</p>
          </m.div>
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.85, ease: EASE }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-forest-800 p-7 text-white"
          >
            <div aria-hidden className="grid-lines absolute inset-0" />
            <Image src="/images/logo-mark.png" alt="" width={324} height={576} className="relative h-12 w-auto self-start" />
            <p className="relative text-[15px] leading-relaxed text-white/80">
              Not a directory or a forum, but real infrastructure.
            </p>
          </m.div>
          <m.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.95, ease: EASE }}
            className="relative aspect-[4/3] overflow-hidden rounded-[28px] lg:aspect-auto"
          >
            <Image src="/images/data-researcher.webp" alt="A data researcher reviewing results on a tablet" fill sizes="(min-width: 1024px) 360px, 50vw" className="object-cover object-[70%_30%]" />
          </m.div>
        </div>
      </div>

      {/* Marquee */}
      <div aria-hidden className="relative mt-16 -mx-6 overflow-hidden border-y border-line py-5">
        <m.div
          className="flex w-max gap-10 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Researchers", "Funders", "Mentors", "Institutions", "Discovery", "Funding", "Commercialization", "Impact"].map((w) => (
              <span key={`${k}-${w}`} className="font-display flex items-center gap-10 text-3xl text-ink/80 sm:text-4xl">
                {w}
                <span className="h-3 w-3 rounded-full bg-leaf-500" />
              </span>
            )),
          )}
        </m.div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Funders: split, arched photo */

export function FundersHero() {
  return (
    <section aria-labelledby="page-title" className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative overflow-hidden rounded-[28px] bg-[#f3f6ee] sm:rounded-[40px]">
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-[0.5]">
          <defs>
            <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1.5" fill="#c9ddb5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-6 pt-32 pb-16 sm:px-10 sm:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:px-14 lg:pb-24">
          <div>
            <FadeUp delay={0.1}>
              <Pill>For Funders</Pill>
            </FadeUp>
            <h1 id="page-title" className="font-display mt-6 text-[clamp(2.6rem,5.6vw,4.6rem)] text-ink">
              <SplitText text="Find credible research." delay={0.2} />{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-forest-600">
                  <SplitText text="Fund with confidence." delay={0.45} />
                </span>
                <m.svg
                  aria-hidden
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-4 w-full text-ember-500"
                >
                  <m.path
                    d="M2 14 C 80 2, 200 2, 298 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 1.1, ease: EASE }}
                  />
                </m.svg>
              </span>
            </h1>
            <FadeUp delay={0.8}>
              <p className="mt-7 max-w-lg text-[16px] leading-relaxed text-mute">
                We help funders discover credible research, make informed funding decisions, and track the impact of
                every investment.
              </p>
            </FadeUp>
            <FadeUp delay={0.9} className="mt-9 flex flex-wrap gap-3">
              <Button href={site.bookingUrl} variant="ember" size="lg" arrow>
                Book a call
              </Button>
              <Button href="#how-it-works" variant="ghost" size="lg" className="text-ink">
                See how it works
              </Button>
            </FadeUp>
            <FadeUp delay={1} className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[13.5px] font-medium text-ink/70">
              {["Pre-vetted pipeline", "Milestone-based escrow", "Impact reporting"].map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-leaf-500 text-white">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  {t}
                </span>
              ))}
            </FadeUp>
          </div>

          <div className="relative mx-auto w-full max-w-[470px]">
            <m.div
              initial={{ opacity: 0, y: 60, clipPath: "inset(100% 0 0 0 round 240px 240px 32px 32px)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0 round 240px 240px 32px 32px)" }}
              transition={{ duration: 1.3, delay: 0.3, ease: EASE }}
              className="relative aspect-[4/5] overflow-hidden rounded-t-[240px] rounded-b-[32px] shadow-[0_50px_100px_-40px_rgba(15,31,8,0.6)]"
            >
              <Image
                src="/images/funder-analyst.webp"
                alt="A funder reviewing portfolio analytics on a laptop"
                fill
                preload
                sizes="(min-width: 1024px) 470px, 90vw"
                className="object-cover object-[62%_center]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/40 to-transparent" />
            </m.div>

            <Floating className="-left-4 top-[18%] sm:-left-16" delay={1.1}>
              <div className="w-[220px] rounded-3xl bg-white p-4 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-mute">Curated pipeline</p>
                {[
                  ["Agri-tech", "Vetted", "bg-leaf-100 text-forest-600"],
                  ["Public health", "Matched", "bg-ember-100 text-ember-600"],
                ].map(([l, s, t]) => (
                  <div key={l} className="mt-2 flex items-center justify-between rounded-xl bg-leaf-50 px-3 py-2 text-[13px] font-medium">
                    {l}
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${t}`}>{s}</span>
                  </div>
                ))}
              </div>
            </Floating>
            <Floating className="-right-3 bottom-[14%] sm:-right-10" delay={1.3} amp={10}>
              <div className="w-[210px] rounded-3xl bg-forest-900 p-4 text-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.6)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">Milestones</p>
                <div className="mt-3 flex gap-1.5">
                  {[1, 1, 1, 0].map((d, i) => (
                    <m.span
                      key={i}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 1.6 + i * 0.15, duration: 0.5 }}
                      className={`h-2 flex-1 origin-left rounded-full ${d ? "bg-leaf-400" : "bg-white/15"}`}
                    />
                  ))}
                </div>
                <p className="mt-3 text-[13px] font-semibold">Milestone 3 complete</p>
              </div>
            </Floating>
            <Floating className="right-6 top-6" delay={1.5} amp={6}>
              <Chip icon="lock" tone="bg-ember-500 text-white">Escrow secured</Chip>
            </Floating>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Researchers: cinematic full-bleed */

export function ResearchersHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section ref={ref} aria-labelledby="page-title" className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative isolate flex min-h-[92svh] items-end overflow-hidden rounded-[28px] bg-forest-950 sm:rounded-[40px] lg:min-h-[760px]">
        <m.div style={{ y }} className="absolute inset-0 -z-10">
          <m.div
            initial={{ scale: 1.18 }}
            animate={{ scale: 1.04 }}
            transition={{ duration: 2.4, ease: EASE }}
            className="absolute inset-0"
          >
            <Image
              src="/images/field-researcher.webp"
              alt="An African field researcher recording observations on a clipboard"
              fill
              preload
              sizes="100vw"
              className="object-cover object-[70%_30%]"
            />
          </m.div>
        </m.div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/90 via-forest-950/55 to-transparent" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />

        <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-6 pt-36 pb-10 sm:px-10 sm:pb-14 lg:grid-cols-[1fr_auto] lg:items-end lg:px-14">
          <div>
            <FadeUp delay={0.2}>
              <Pill dark>For Researchers</Pill>
            </FadeUp>
            <h1 id="page-title" className="font-display mt-6 max-w-[14ch] text-[clamp(2.6rem,6.4vw,5.4rem)] text-white">
              <SplitText text="Your research deserves to be seen and funded." delay={0.3} />
            </h1>
            <FadeUp delay={0.9}>
              <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-white/80">
                Nnyocha helps African researchers access funding, mentorship, and the visibility needed to take their
                work from idea to impact.
              </p>
            </FadeUp>
            <FadeUp delay={1} className="mt-9 flex flex-wrap gap-3">
              <Button href="#waitlist" variant="ember" size="lg" arrow>
                Join as a Researcher
              </Button>
              <Button href="#how-it-works" variant="ghost" size="lg" className="text-white">
                How it works
              </Button>
            </FadeUp>
          </div>

          <m.div
            aria-hidden
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1.1, ease: EASE }}
            className="hidden w-[300px] rounded-[26px] bg-white/10 p-5 text-white ring-1 ring-white/20 backdrop-blur-xl lg:block"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-leaf-500">
                <Icon name="flask" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">Your research profile</p>
                <p className="flex items-center gap-1 text-xs text-leaf-400">
                  <Icon name="badge" className="h-3.5 w-3.5" /> Verified
                </p>
              </div>
            </div>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">Funding readiness</p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
              <m.div
                initial={{ width: "0%" }}
                animate={{ width: "82%" }}
                transition={{ delay: 1.5, duration: 1.4, ease: EASE }}
                className="h-full rounded-full bg-gradient-to-r from-leaf-400 to-ember-500"
              />
            </div>
            <div className="mt-5 space-y-2">
              {[
                ["target", "Matched with funders"],
                ["users", "Mentor assigned"],
              ].map(([icon, label], i) => (
                <m.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.8 + i * 0.2 }}
                  className="flex items-center gap-2.5 rounded-xl bg-white/10 px-3 py-2 text-[13px] font-medium"
                >
                  <Icon name={icon as IconName} className="h-4 w-4 text-leaf-400" />
                  {label}
                </m.div>
              ))}
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Mentors: split + card-hand fan */

const fan = [
  { src: "/images/field-researcher.webp", alt: "A field researcher recording observations", label: "Field experts", rotate: -24 },
  { src: "/images/health-data.webp", alt: "Medical research data on a laptop in a library", label: "Industry scientists", rotate: -12 },
  { src: "/images/scientist-plant.webp", alt: "A plant scientist in a laboratory", label: "Experienced researchers", rotate: 0 },
  { src: "/images/data-researcher.webp", alt: "A data researcher with a tablet in a server room", label: "Innovation leaders", rotate: 12 },
  { src: "/images/lab-notes.webp", alt: "A lab researcher writing up results", label: "University faculty", rotate: 24 },
];

export function MentorsHero() {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden px-6 pt-32 pb-12 sm:pt-40 lg:pb-20">
      <div aria-hidden className="absolute -right-40 top-10 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(242,183,5,0.25),rgba(242,183,5,0))]" />
      <div aria-hidden className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(127,189,87,0.18),rgba(127,189,87,0))]" />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-4">
        <div className="text-center lg:text-left">
          <FadeUp delay={0.1}>
            <Pill>For Mentors</Pill>
          </FadeUp>
          <h1 id="page-title" className="font-display mx-auto mt-6 max-w-[15ch] text-[clamp(2.4rem,4.8vw,4.1rem)] text-ink lg:mx-0">
            <SplitText text="Help Shape Africa’s Next Research Breakthroughs" delay={0.2} />
          </h1>
          <FadeUp delay={0.8}>
            <p className="mx-auto mt-6 max-w-md text-[16px] leading-relaxed text-mute lg:mx-0">
              Join a community of experienced researchers, industry practitioners, and innovation leaders.
            </p>
          </FadeUp>
          <FadeUp delay={0.9} className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button href="#mentor-waitlist" variant="ember" size="lg" arrow>
              Become a Mentor
            </Button>
            <Button href="#how-it-works" variant="ink" size="lg">
              How it works
            </Button>
          </FadeUp>
          <FadeUp delay={1.05} className="mt-10 flex items-center justify-center gap-4 lg:justify-start">
            <div className="flex -space-x-3">
              {fan.slice(0, 4).map((f) => (
                <span key={f.src} className="relative h-11 w-11 overflow-hidden rounded-full ring-[3px] ring-white">
                  <Image src={f.src} alt="" fill sizes="44px" className="object-cover" />
                </span>
              ))}
              <span className="grid h-11 w-11 place-items-center rounded-full bg-leaf-500 text-white ring-[3px] ring-white">
                <Icon name="spark" className="h-4 w-4" />
              </span>
            </div>
            <p className="max-w-[16rem] text-left text-[13.5px] leading-snug text-mute">
              Researchers, practitioners &amp; innovators guiding the next generation.
            </p>
          </FadeUp>
        </div>

        {/* Card-hand fan */}
        <div className="relative mx-auto h-[340px] w-full max-w-[600px] sm:h-[480px] lg:h-[560px]">
          <m.div
            className="absolute inset-0"
            animate={{ rotate: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            style={{ originX: 0.5, originY: 1 }}
          >
            {fan.map((c, i) => {
              const center = i === 2;
              return (
                <m.figure
                  key={c.src}
                  initial={{ rotate: 0, y: 120, opacity: 0 }}
                  animate={{ rotate: c.rotate, y: 0, opacity: 1 }}
                  transition={{ duration: 1.4, delay: 0.5 + Math.abs(i - 2) * 0.1, ease: EASE }}
                  whileHover={{ y: -28, scale: 1.04, zIndex: 40, transition: { duration: 0.4 } }}
                  style={{ originX: 0.5, originY: 2, zIndex: 10 - Math.abs(i - 2) }}
                  className="absolute bottom-[14%] left-1/2 -ml-[70px] w-[140px] cursor-pointer sm:-ml-[100px] sm:w-[200px] lg:-ml-[110px] lg:w-[220px]"
                >
                  <div
                    className={`relative aspect-[3/4] overflow-hidden rounded-[22px] bg-leaf-100 ring-4 ring-white sm:rounded-[26px] ${
                      center ? "shadow-[0_50px_90px_-30px_rgba(15,31,8,0.6)]" : "shadow-[0_30px_60px_-30px_rgba(15,31,8,0.5)]"
                    }`}
                  >
                    <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1024px) 240px, 210px" className="object-cover" preload={center} />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent" />
                    <figcaption className="absolute bottom-3 left-3 right-3 truncate rounded-full bg-white/90 px-3 py-1.5 text-center text-[11px] font-semibold text-forest-900 backdrop-blur sm:text-xs">
                      {c.label}
                    </figcaption>
                  </div>
                </m.figure>
              );
            })}
          </m.div>

          <Floating className="left-0 top-[6%] hidden sm:block" delay={1.7}>
            <Chip icon="mic" tone="bg-ember-500 text-white">Session booked</Chip>
          </Floating>
          <Floating className="right-0 top-[14%] hidden sm:block" delay={1.9} amp={10}>
            <Chip icon="check" tone="bg-leaf-500 text-white">Proposal reviewed</Chip>
          </Floating>
          <Floating className="bottom-0 left-1/2 -translate-x-1/2" delay={2.1} amp={5}>
            <div className="flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-leaf-400" />
              Mentor waitlist open
            </div>
          </Floating>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Legal: quiet document header */

export function LegalHero({ title, intro, updated }: { title: string; intro: string; updated: string }) {
  return (
    <section aria-labelledby="page-title" className="px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative overflow-hidden rounded-[28px] bg-[#f4f5f2] px-6 pt-36 pb-14 text-center sm:rounded-[40px] sm:pt-44 sm:pb-20">
        <svg aria-hidden className="absolute inset-0 h-full w-full opacity-60">
          <defs>
            <pattern id="ruled" width="100%" height="34" patternUnits="userSpaceOnUse">
              <line x1="0" y1="33" x2="100%" y2="33" stroke="#e3e6df" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ruled)" />
        </svg>
        <div className="relative mx-auto max-w-3xl">
          <FadeUp delay={0.1}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-mute ring-1 ring-line">
              <Icon name="book" className="h-3.5 w-3.5 text-leaf-600" /> Legal · Last updated {updated}
            </span>
          </FadeUp>
          <h1 id="page-title" className="font-display mt-6 text-[clamp(2.4rem,5.4vw,4.4rem)] text-ink">
            <SplitText text={title} delay={0.2} />
          </h1>
          <FadeUp delay={0.6}>
            <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-mute">{intro}</p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
