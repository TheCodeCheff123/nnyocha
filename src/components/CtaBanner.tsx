"use client";

import Image from "next/image";
import { m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "./Button";
import { EASE } from "./motion";

export function CtaBanner({
  title,
  highlight,
  description,
  cta,
  secondary,
  image = "/images/scientist-plant.webp",
}: {
  image?: string;
  title: string;
  highlight: string;
  description: string;
  cta: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section aria-labelledby="cta-title" className="px-4 py-10 sm:px-6 sm:py-16">
      <m.div
        ref={ref}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: EASE }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[28px] bg-forest-950 px-6 py-16 text-center text-white sm:rounded-[36px] sm:px-12 sm:py-20"
      >
        <m.div aria-hidden style={{ y }} className="absolute -inset-y-[15%] inset-x-0">
          <Image
            src={image}
            alt=""
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover object-[70%_30%] opacity-55 saturate-[0.85]"
          />
        </m.div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_90%_at_50%_50%,rgba(15,31,8,0.72),rgba(15,31,8,0.93))]" />
        <div aria-hidden className="grid-lines absolute inset-0 opacity-50" />

        <div className="relative">
          <h2 id="cta-title" className="font-display mx-auto max-w-2xl text-[clamp(1.75rem,3.6vw,2.6rem)]">
            {title}{" "}
            <span className="relative inline-block whitespace-nowrap px-1.5">
              <m.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
                className="absolute inset-0 origin-left rounded-md bg-leaf-500"
              />
              <span className="relative text-leaf-100">{highlight}</span>
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-white/75">{description}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button href={cta.href} variant="ember" arrow>
              {cta.label}
            </Button>
            {secondary ? (
              <Button href={secondary.href} variant="ghost" className="text-white">
                {secondary.label}
              </Button>
            ) : null}
          </div>
        </div>
      </m.div>
    </section>
  );
}
