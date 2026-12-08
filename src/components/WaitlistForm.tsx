"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { EASE } from "./motion";

type Field = { name: string; label: string; type?: string; required?: boolean; placeholder?: string; textarea?: boolean };

export function WaitlistForm({
  role,
  fields,
  submitLabel,
}: {
  role: "Researcher" | "Mentor";
  fields: Field[];
  submitLabel: string;
}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = fields.map((f) => `${f.label}: ${String(data.get(f.name) ?? "").trim()}`);
    const subject = `${role} waitlist: ${String(data.get("name") ?? "").trim()}`;
    const body = `Hello Nnyocha team,\n\nI'd like to join the ${role.toLowerCase()} waitlist.\n\n${lines.join("\n")}\n`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <m.div
            key="sent"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="rounded-3xl bg-white p-8 text-center sm:p-10"
            role="status"
          >
            <m.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
              className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf-500 text-white"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
            </m.span>
            <p className="font-display mt-5 text-2xl text-ink">Almost there!</p>
            <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-mute">
              Your email app should have opened with your details. Hit send and we&rsquo;ll be in touch. If nothing opened, email us at{" "}
              <a className="font-semibold text-forest-600 underline underline-offset-2" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-6 text-sm font-semibold text-ink underline underline-offset-4"
            >
              Edit my details
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="grid gap-4 rounded-3xl bg-white p-6 sm:grid-cols-2 sm:p-8"
          >
            {fields.map((f) => (
              <label key={f.name} className={`grid gap-1.5 text-left ${f.textarea ? "sm:col-span-2" : ""}`}>
                <span className="text-[13px] font-semibold text-ink">
                  {f.label}
                  {f.required ? <span className="text-ember-500"> *</span> : null}
                </span>
                {f.textarea ? (
                  <textarea
                    name={f.name}
                    required={f.required}
                    placeholder={f.placeholder}
                    rows={4}
                    className="resize-none rounded-2xl border border-line bg-leaf-50/60 px-4 py-3 text-[15px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-mute/60 focus:border-leaf-500 focus:shadow-[0_0_0_4px_rgba(98,168,59,0.15)]"
                  />
                ) : (
                  <input
                    name={f.name}
                    type={f.type ?? "text"}
                    required={f.required}
                    placeholder={f.placeholder}
                    autoComplete={f.name === "email" ? "email" : f.name === "name" ? "name" : "off"}
                    className="h-12 rounded-2xl border border-line bg-leaf-50/60 px-4 text-[15px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-mute/60 focus:border-leaf-500 focus:shadow-[0_0_0_4px_rgba(98,168,59,0.15)]"
                  />
                )}
              </label>
            ))}
            <div className="flex flex-col items-start gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-mute">
                Submitting opens your email app with your details addressed to {site.email}.
              </p>
              <button
                type="submit"
                className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-ember-500 px-7 text-sm font-semibold text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-ember-600"
              >
                {submitLabel}
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
