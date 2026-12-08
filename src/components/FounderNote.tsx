import { founderNote } from "@/lib/site";
import { Reveal, SplitText } from "./motion";

export function FounderNote() {
  return (
    <section aria-labelledby="founder-note" className="px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
        <h2 id="founder-note" className="font-display text-[clamp(2.25rem,4.5vw,3.25rem)] md:text-right">
          <SplitText text="Founder’s Note" inView />
        </h2>
        <Reveal x={40} y={0} scale={0.96}>
          <figure className="dashed-gold relative rotate-[-1deg] bg-gold-500 p-7 transition-transform duration-500 ease-out-expo hover:rotate-0 sm:p-9">
            <svg aria-hidden viewBox="0 0 32 24" className="absolute -top-4 left-7 h-8 w-10 text-forest-800">
              <path
                fill="currentColor"
                d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h6v12H0Zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h6v12H19Z"
              />
            </svg>
            <blockquote className="text-[15px] leading-relaxed text-forest-900 sm:text-base">
              <p>{founderNote}</p>
            </blockquote>
            <figcaption className="mt-5 text-[13px] font-semibold text-forest-800">
              — Founder, Nnyocha
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
