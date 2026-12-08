"use client";

import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Eyebrow } from "../SectionHeading";
import { EASE, SplitText } from "../motion";

const problems = [
  {
    title: "Funding & support are difficult to access",
    body: "Researchers spend too much time searching for funding, while funders struggle to identify credible research.",
    tone: "bg-white ring-1 ring-line shadow-[0_24px_60px_-30px_rgba(15,31,8,0.35)]",
  },
  {
    title: "Credible projects are hard to source",
    body: "There is no single place to find, evaluate, and compare credible research opportunities.",
    tone: "bg-leaf-100 shadow-[0_24px_60px_-30px_rgba(61,107,34,0.45)]",
  },
];

export function ProblemSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 6]);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1.1, 0.8]);

  return (
    <section ref={ref} aria-labelledby="problem-title" className="px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1140px] items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto aspect-square w-full max-w-[440px]">
          <m.div
            aria-hidden
            style={{ scale: glow }}
            className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(127,189,87,0.35),rgba(127,189,87,0)_70%)]"
          />
          <m.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2, ease: EASE }}
            className="relative h-full w-full"
          >
            <m.div style={{ y, rotate }} className="relative h-full w-full">
              <Image
                src="/images/microscope.webp"
                alt="A laboratory microscope, representing the research Nnyocha helps bring to funders"
                fill
                sizes="(min-width: 1024px) 440px, 80vw"
                className="object-contain drop-shadow-[0_24px_24px_rgba(15,31,8,0.16)]"
              />
            </m.div>
          </m.div>
        </div>

        <div>
          <Eyebrow>The Problem</Eyebrow>
          <h2 id="problem-title" className="font-display mt-3 max-w-xl text-[clamp(2rem,3.8vw,3rem)]">
            <SplitText text="Research and Funding Rarely Meet" inView />
          </h2>

          <div className="mt-10 grid gap-5">
            {problems.map((p, i) => (
              <m.article
                key={p.title}
                initial={{ opacity: 0, y: 40, rotate: i ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.9, delay: 0.15 * i, ease: EASE }}
                whileHover={{ y: -6 }}
                className={`rounded-2xl p-7 sm:p-8 ${p.tone}`}
              >
                <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">{p.title}</h3>
                <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-mute">{p.body}</p>
              </m.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
