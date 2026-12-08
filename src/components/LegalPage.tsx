import type { ReactNode } from "react";
import { Breadcrumbs } from "./Blocks";
import { LegalHero } from "./heroes";
import { Reveal } from "./motion";

export function LegalPage({
  title,
  path,
  intro,
  updated,
  sections,
}: {
  title: string;
  path: string;
  intro: string;
  updated: string;
  sections: { id: string; title: string; body: ReactNode }[];
}) {
  return (
    <>
      <Breadcrumbs items={[{ name: title, path }]} />
      <LegalHero title={title} intro={intro} updated={updated} />
      <div className="mx-auto grid max-w-[1180px] gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[260px_1fr] lg:gap-20">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-32">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-mute">On this page</p>
            <ol className="mt-4 space-y-1 border-l border-line">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-[14px] text-mute transition-colors hover:border-leaf-500 hover:text-ink"
                  >
                    {i + 1}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <Reveal y={20} amount={0}>
          <article className="prose-legal max-w-3xl">
            {sections.map((s, i) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id} className={i === 0 ? "!mt-0" : ""}>
                  {i + 1}. {s.title}
                </h2>
                {s.body}
              </section>
            ))}
          </article>
        </Reveal>
      </div>
    </>
  );
}
