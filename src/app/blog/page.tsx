import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Blocks";
import { BlogHero } from "@/components/BlogShowcase";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";
import { site } from "@/lib/site";

const description =
  "Insights, stories and practical guides on funding, mentoring and commercialising African research, from the Nnyocha team and community.";

export const metadata: Metadata = pageMetadata({
  title: "Blog: Insights on African Research & Funding",
  description,
  path: "/blog",
  socialTitle: "The Nnyocha Blog",
});

const topics = [
  { label: "Funding readiness", src: "/images/lab-notes.webp", body: "Stronger proposals, budgets and impact cases." },
  { label: "Funder perspectives", src: "/images/funder-analyst.webp", body: "Mandates, diligence and milestone-based capital." },
  { label: "Mentorship", src: "/images/scientist-plant.webp", body: "Lessons from mentors and mentees." },
  { label: "Commercialisation", src: "/images/tablet-plants.webp", body: "From lab to product, partnership and policy." },
  { label: "Health & data", src: "/images/health-data.webp", body: "Data-driven research across the continent." },
  { label: "Ecosystem stories", src: "/images/field-researcher.webp", body: "The people building Africa’s research future." },
];

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
      <BlogHero />

      <section aria-labelledby="topics-title" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading id="topics-title" eyebrow="Browse by topic" title="Explore what we write about" />
            <Reveal y={10}>
              <Button href={site.blogUrl} variant="ghost" className="text-ink" arrow>
                View all on Substack
              </Button>
            </Reveal>
          </div>
          <Stagger className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6" stagger={0.07}>
            {topics.map((t) => (
              <StaggerItem key={t.label} as="article">
                <a
                  href={site.blogUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                  aria-label={`Read about ${t.label} on the Nnyocha Substack`}
                >
                  <div className="relative aspect-square overflow-hidden rounded-[22px]">
                    <Image
                      src={t.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
                      className="object-cover saturate-[0.85] transition-transform duration-700 ease-out-expo group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-forest-950/25 transition-colors duration-500 group-hover:bg-forest-950/45" />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-ink shadow">
                      {t.label}
                    </span>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-snug text-mute">{t.body}</p>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="subscribe-title" className="px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="relative mx-auto grid max-w-[1240px] overflow-hidden rounded-[28px] bg-forest-800 sm:rounded-[40px] lg:grid-cols-2">
          <div className="relative px-6 py-14 text-white sm:px-12 sm:py-20">
            <div aria-hidden className="grid-lines absolute inset-0" />
            <div className="relative">
              <h2 id="subscribe-title" className="font-display max-w-md text-[clamp(1.9rem,4vw,3rem)]">
                <SplitText text="Never miss a breakthrough story." inView />
              </h2>
              <Reveal delay={0.15}>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/75">
                  Join researchers, funders and mentors who follow Nnyocha on Substack for new insights from across the
                  continent.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={site.blogUrl} variant="ember" arrow>
                    Subscribe on Substack
                  </Button>
                  <Button href={site.socials.linkedin} variant="ghost" className="text-white">
                    Follow on LinkedIn
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
          <div className="relative min-h-[280px]">
            <Image
              src="/images/tablet-plants.webp"
              alt="Reading plant research on a tablet"
              fill
              sizes="(min-width: 1024px) 620px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-800 via-forest-800/20 to-transparent lg:via-transparent" />
          </div>
        </div>
      </section>
    </>
  );
}
