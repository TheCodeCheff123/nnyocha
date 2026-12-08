import type { ReactNode } from "react";
import { Reveal, SplitText } from "./motion";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 text-[13px] font-medium tracking-wide ${
        light ? "text-white/70" : "text-mute"
      }`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${light ? "bg-leaf-400" : "bg-ember-500"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
  id,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  id?: string;
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow ? (
        <Reveal y={12}>
          <Eyebrow light={light}>{eyebrow}</Eyebrow>
        </Reveal>
      ) : null}
      <h2
        id={id}
        className={`font-display mt-3 text-[clamp(2rem,4.2vw,3.25rem)] ${light ? "text-white" : "text-ink"}`}
      >
        <SplitText text={title} inView />
      </h2>
      {intro ? (
        <Reveal delay={0.15} y={16}>
          <p className={`mt-5 text-[15.5px] leading-relaxed ${light ? "text-white/75" : "text-mute"} ${center ? "mx-auto" : ""} max-w-xl`}>
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
