"use client";

import { m } from "framer-motion";
import { useId, useState } from "react";
import { faqs } from "@/lib/site";
import { SectionHeading } from "./SectionHeading";
import { EASE, Stagger, StaggerItem } from "./motion";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section aria-labelledby="faq-title" className="px-6 py-20 sm:py-28">
      <SectionHeading id="faq-title" eyebrow="FAQs" title="Answers you might need" align="center" />
      <Stagger as="ul" className="mx-auto mt-12 max-w-3xl" stagger={0.06}>
        {faqs.map((f, i) => {
          const isOpen = open === i;
          const panelId = `${baseId}-panel-${i}`;
          const btnId = `${baseId}-btn-${i}`;
          return (
            <StaggerItem as="li" key={f.q} className="border-b border-line">
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full items-center justify-between gap-6 py-5 text-left text-[15px] font-medium text-ink transition-colors hover:text-forest-600 sm:text-base"
                >
                  {f.q}
                  <m.span
                    aria-hidden
                    animate={{ rotate: isOpen ? 180 : 0, backgroundColor: isOpen ? "#62a83b" : "#f2f7ec", color: isOpen ? "#fff" : "#172d0d" }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full"
                  >
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </m.span>
                </button>
              </h3>
              {/* Answers always stay in the DOM so search engines can read them. */}
              <m.div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                inert={!isOpen}
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="max-w-2xl pb-6 pr-12 text-[15px] leading-relaxed text-mute">{f.a}</p>
              </m.div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </section>
  );
}
