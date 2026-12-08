import Link from "next/link";

/** Static-export-friendly redirect: instant meta refresh plus a visible fallback link. */
export function RedirectPage({ to, label }: { to: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <section className="grid min-h-[60vh] place-items-center px-6 pt-32 text-center">
        <p className="text-mute">
          This page has moved to{" "}
          <Link href={to} className="font-semibold text-forest-600 underline underline-offset-4">
            {label}
          </Link>
          .
        </p>
      </section>
    </>
  );
}
