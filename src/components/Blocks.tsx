import type { ReactNode } from "react";
import { JsonLd } from "./JsonLd";
import { Stagger, StaggerItem } from "./motion";
import { site } from "@/lib/site";

/** Numbered process steps with an animated connecting rail. */
export function Steps({
  steps,
  dark = false,
}: {
  steps: { title: string; body?: string }[];
  dark?: boolean;
}) {
  return (
    <Stagger as="ol" className={`relative grid gap-5 sm:grid-cols-2 ${steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`} stagger={0.12}>
      {steps.map((s, i) => (
        <StaggerItem
          as="li"
          key={s.title}
          className={`group relative overflow-hidden rounded-[22px] p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-2 ${
            dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-white ring-1 ring-line shadow-[0_24px_60px_-40px_rgba(15,31,8,0.45)]"
          }`}
        >
          <span
            aria-hidden
            className={`font-display block text-[64px] leading-none transition-colors duration-500 ${
              dark ? "text-white/10 group-hover:text-leaf-400/40" : "text-leaf-100 group-hover:text-leaf-400/50"
            }`}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className={`mt-6 text-[17px] font-semibold leading-snug tracking-tight ${dark ? "text-white" : "text-ink"}`}>
            {s.title}
          </h3>
          {s.body ? (
            <p className={`mt-2 text-[14.5px] leading-relaxed ${dark ? "text-white/70" : "text-mute"}`}>{s.body}</p>
          ) : null}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Grid of icon feature cards. */
export function FeatureGrid({
  items,
  columns = 4,
}: {
  items: { title: string; body: string; icon?: ReactNode }[];
  columns?: 2 | 3 | 4;
}) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <Stagger className={`grid gap-5 ${cols}`} stagger={0.07}>
      {items.map((f, i) => (
        <StaggerItem
          as="article"
          key={f.title}
          className="group relative overflow-hidden rounded-[22px] bg-white p-7 ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-2 hover:shadow-[0_30px_60px_-35px_rgba(15,31,8,0.5)]"
        >
          <span
            aria-hidden
            className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-leaf-100 opacity-0 transition-[opacity,transform] duration-700 ease-out-expo group-hover:scale-150 group-hover:opacity-100"
          />
          <span
            aria-hidden
            className={`relative grid h-11 w-11 place-items-center rounded-xl ${
              ["bg-ember-100 text-ember-600", "bg-leaf-100 text-forest-600", "bg-forest-900 text-leaf-400"][i % 3]
            }`}
          >
            {f.icon ?? <DefaultIcon />}
          </span>
          <h3 className="relative mt-6 text-[17px] font-semibold tracking-tight text-ink">{f.title}</h3>
          <p className="relative mt-2 text-[14.5px] leading-relaxed text-mute">{f.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

function DefaultIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: it.name,
          item: `${site.url}${it.path === "/" ? "/" : `${it.path}/`}`,
        })),
      }}
    />
  );
}
