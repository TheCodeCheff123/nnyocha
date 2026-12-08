import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "ember" | "leaf" | "ink" | "white" | "ghost";

const styles: Record<Variant, string> = {
  ember:
    "bg-ember-500 text-white hover:bg-ember-600 shadow-[0_10px_30px_-10px_rgba(255,92,0,0.7)]",
  leaf: "bg-leaf-500 text-white hover:bg-leaf-600 shadow-[0_10px_30px_-12px_rgba(98,168,59,0.8)]",
  ink: "bg-ink text-white hover:bg-forest-800",
  white: "bg-white text-forest-900 hover:bg-leaf-50",
  ghost:
    "bg-transparent text-current ring-1 ring-inset ring-current/25 hover:ring-current/60",
};

export function Button({
  href,
  children,
  variant = "ember",
  className = "",
  external,
  size = "md",
  arrow = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
}) {
  const sizes = {
    sm: "h-10 px-5 text-[13px]",
    md: "h-12 px-7 text-sm",
    lg: "h-14 px-9 text-[15px]",
  };
  const cls = `group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-tight transition-[background-color,transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 active:translate-y-0 ${sizes[size]} ${styles[variant]} ${className}`;

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out-expo group-hover:translate-x-full" />
      <span className="relative">{children}</span>
      {arrow ? (
        <svg
          aria-hidden
          viewBox="0 0 16 16"
          className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
        >
          <path
            d="M3 8h10M9 4l4 4-4 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : null}
    </>
  );

  if (external || href.startsWith("http") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
