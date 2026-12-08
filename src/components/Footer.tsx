import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { Reveal } from "./motion";

const socials = [
  {
    label: "Nnyocha on LinkedIn",
    href: site.socials.linkedin,
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.05 3.79-2.05 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4V9.75Z",
  },
  {
    label: "Nnyocha on X",
    href: site.socials.x,
    path: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z",
  },
  {
    label: "Nnyocha on Instagram",
    href: site.socials.instagram,
    path: "M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.2 12 2.2Zm0 4.76a5.04 5.04 0 1 0 0 10.08 5.04 5.04 0 0 0 0-10.08Zm0 8.31a3.27 3.27 0 1 1 0-6.54 3.27 3.27 0 0 1 0 6.54Zm5.24-9.69a1.18 1.18 0 1 0 0 2.36 1.18 1.18 0 0 0 0-2.36Z",
  },
];

export function Footer() {
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative overflow-hidden rounded-[28px] bg-forest-700 px-6 pt-12 pb-8 text-white sm:rounded-[40px] sm:px-12 sm:pt-16 lg:px-16">
        <div aria-hidden className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-[1240px]">
          <Reveal y={60} duration={1.2} amount={0.3}>
            <Link href="/" aria-label="Nnyocha home" className="block">
              <Image
                src="/images/logo-white.png"
                alt="Nnyocha"
                width={2538}
                height={576}
                sizes="(min-width: 1280px) 1240px, 92vw"
                className="h-auto w-full"
              />
            </Link>
          </Reveal>

          <div className="mt-12 flex flex-col gap-8 md:mt-16 md:flex-row md:items-end md:justify-between">
            <address className="max-w-sm text-sm not-italic leading-relaxed text-white/75">
              {site.address.full}
              <br />
              <a
                href={`mailto:${site.email}`}
                className="mt-1 inline-block text-white transition-colors hover:text-leaf-400"
              >
                {site.email}
              </a>
            </address>

            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/85">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition-colors hover:text-leaf-400">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-8 h-px w-full bg-white/15" />

          <div className="mt-6 flex flex-col-reverse gap-5 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Copyright 2026 | Nnyocha | All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <ul className="flex items-center gap-2">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-leaf-500"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                        <path d={s.path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="text-white/85 underline underline-offset-4 hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms-and-conditions" className="text-white/85 underline underline-offset-4 hover:text-white">
                Terms &amp; Conditions
              </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
