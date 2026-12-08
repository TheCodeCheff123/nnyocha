"use client";

import Image from "next/image";
import { m, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { EASE, SplitText } from "./motion";

export const stories = [
  {
    tag: "Funding readiness",
    title: "What makes a research proposal truly fundable",
    src: "/images/lab-notes.webp",
    alt: "A researcher writing up lab results",
  },
  {
    tag: "Funder perspectives",
    title: "How milestone-based capital builds trust on both sides",
    src: "/images/funder-analyst.webp",
    alt: "A funder reviewing analytics on a laptop",
  },
  {
    tag: "Mentorship",
    title: "Guiding research from idea to impact",
    src: "/images/scientist-plant.webp",
    alt: "A scientist studying a plant seedling",
  },
  {
    tag: "Health research",
    title: "Data, discovery and the future of African health research",
    src: "/images/health-data.webp",
    alt: "Medical imaging data on a laptop",
  },
  {
    tag: "Fieldwork",
    title: "Taking research from the field to the funder’s desk",
    src: "/images/field-researcher.webp",
    alt: "A field researcher taking notes outdoors",
  },
  {
    tag: "Commercialisation",
    title: "Turning African research into products and partnerships",
    src: "/images/tablet-plants.webp",
    alt: "A person browsing plant research on a tablet",
  },
  {
    tag: "Technology",
    title: "Why research infrastructure matters for the continent",
    src: "/images/data-researcher.webp",
    alt: "A researcher reading data on a tablet in a server room",
  },
];

export function BlogHero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [bounds, setBounds] = useState({ left: 0, right: 0 });
  const dragging = useRef(false);

  useEffect(() => {
    const measure = () => {
      const vw = viewportRef.current?.offsetWidth ?? 0;
      const tw = trackRef.current?.scrollWidth ?? 0;
      setBounds({ left: Math.min(0, vw - tw), right: 0 });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const step = (dir: 1 | -1) => {
    const card = trackRef.current?.querySelector("a");
    const w = (card?.getBoundingClientRect().width ?? 400) + 20;
    const next = Math.max(bounds.left, Math.min(0, x.get() - dir * w));
    animate(x, next, { duration: 0.7, ease: EASE });
  };

  return (
    <section aria-labelledby="page-title" className="px-3 pt-28 sm:px-5 sm:pt-32">
      <div className="relative overflow-hidden rounded-[28px] bg-[#f1f2ef] pt-14 pb-10 sm:rounded-[40px] sm:pt-20 sm:pb-14">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[13px] font-semibold uppercase tracking-[0.16em] text-leaf-600"
          >
            The Nnyocha Blog
          </m.p>
          <h1 id="page-title" className="font-display mt-4 text-[clamp(2.1rem,4.4vw,3.9rem)] text-ink">
            <SplitText text="A place for research ideas, stories & breakthroughs" delay={0.15} stagger={0.05} />
          </h1>
        </div>

        <div ref={viewportRef} className="relative mt-12 overflow-hidden sm:mt-14">
          <m.div
            ref={trackRef}
            drag="x"
            dragConstraints={bounds}
            dragElastic={0.08}
            style={{ x }}
            onDragStart={() => {
              dragging.current = true;
            }}
            onDragEnd={() => {
              setTimeout(() => (dragging.current = false), 50);
            }}
            className="flex cursor-grab gap-5 px-6 active:cursor-grabbing sm:px-10"
          >
            {stories.map((s, i) => (
              <m.a
                key={s.title}
                href={site.blogUrl}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                onClick={(e) => {
                  if (dragging.current) e.preventDefault();
                }}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.4 + i * 0.08, ease: EASE }}
                className="group relative block aspect-[4/3] w-[82vw] shrink-0 overflow-hidden rounded-[24px] sm:w-[520px]"
              >
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 640px) 520px, 82vw"
                  preload={i < 2}
                  className="pointer-events-none object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <span className="absolute left-5 top-5 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-ink">
                  {s.tag}
                </span>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <h2 className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{s.title}</h2>
                  <p className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-white/80">
                    Read on Substack
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
                  </p>
                </div>
              </m.a>
            ))}
          </m.div>

          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous stories"
            className="absolute left-4 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-105 sm:left-8"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next stories"
            className="absolute right-4 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg transition-transform hover:scale-105 sm:right-8"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
