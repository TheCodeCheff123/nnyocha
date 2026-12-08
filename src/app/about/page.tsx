import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AboutHero } from "@/components/heroes";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Blocks";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { FounderNote } from "@/components/FounderNote";
import { Icon, type IconName } from "@/components/Icons";
import { Eyebrow, SectionHeading } from "@/components/SectionHeading";
import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";
import { site } from "@/lib/site";

const description =
  "Nnyocha is building the trusted infrastructure African research has always needed, connecting researchers, funders, mentors, and institutions so great research can be discovered, supported, and scaled.";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description,
  path: "/about",
  socialTitle: "About Nnyocha",
});

const audiences: { title: string; body: string; href: string; icon: IconName; tone: string }[] = [
  { title: "Funders", body: "To discover and deploy into vetted opportunities.", href: "/funders", icon: "coin", tone: "bg-ember-500" },
  { title: "Researchers", body: "To access funding, mentorship, and visibility.", href: "/researchers", icon: "flask", tone: "bg-leaf-500" },
  { title: "Mentors", body: "To guide emerging talent with structure and purpose.", href: "/mentors", icon: "compass", tone: "bg-ink" },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About", path: "/about" }]} />
      <AboutHero />

      {/* Why we exist */}
      <section aria-labelledby="why-title" className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1140px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Eyebrow>Why Nnyocha Exists</Eyebrow>
            <h2 id="why-title" className="font-display mt-3 text-[clamp(2rem,4vw,3rem)]">
              <SplitText text="Great research shouldn’t go unseen." inView />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-[16px] leading-relaxed text-mute sm:text-[17px]">
              <p>
                Across Africa, exceptional research is being done every day. Too much of it remains
                disconnected from the funding, mentorship, and partnerships it needs to create
                lasting impact.
              </p>
              <p>
                <strong className="text-ink">Researchers struggle to gain visibility. Funders struggle to find credible opportunities.</strong>{" "}
                Nnyocha was built to close that gap, not with a directory or a forum, but with real
                infrastructure.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & vision */}
      <section aria-label="Mission and vision" className="px-4 sm:px-6">
        <Stagger className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-2" stagger={0.15}>
          <StaggerItem as="article" className="group relative overflow-hidden rounded-[28px] bg-forest-800 p-8 text-white sm:p-12">
            <div aria-hidden className="grid-lines absolute inset-0 opacity-70" />
            <span aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-leaf-500/25 blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <div className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf-500 text-white">
                <Icon name="target" className="h-6 w-6" />
              </span>
              <h2 className="font-display mt-8 text-3xl">Our Mission</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/80">
                To build the trusted infrastructure connecting African research with the capital,
                mentorship, and partnerships it needs to create lasting impact.
              </p>
            </div>
          </StaggerItem>
          <StaggerItem as="article" className="group relative overflow-hidden rounded-[28px] bg-gold-500 p-8 text-forest-900 sm:p-12">
            <span aria-hidden className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-white/30 blur-3xl transition-transform duration-700 group-hover:scale-125" />
            <div className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-900 text-gold-500">
                <Icon name="eye" className="h-6 w-6" />
              </span>
              <h2 className="font-display mt-8 text-3xl">Our Vision</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-forest-900/85">
                A future where every high-potential African researcher has what they need to solve
                the challenges that matter most.
              </p>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      {/* Who we work with */}
      <section aria-labelledby="who-title" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading
            id="who-title"
            eyebrow="Who We Work With"
            title="Built for the entire research ecosystem"
            align="center"
          />
          <Stagger className="mt-14 grid gap-5 md:grid-cols-3" stagger={0.1}>
            {audiences.map((a) => (
              <StaggerItem key={a.title} as="article">
                <Link
                  href={a.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white p-8 ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-2 hover:shadow-[0_40px_70px_-40px_rgba(15,31,8,0.55)]"
                >
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl text-white ${a.tone}`}>
                    <Icon name={a.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="font-display mt-8 text-2xl">{a.title}</h3>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed text-mute">{a.body}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                    Learn more
                    <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-leaf-100 transition-[transform,background-color] duration-300 group-hover:translate-x-1 group-hover:bg-leaf-500 group-hover:text-white">
                      →
                    </span>
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <FounderNote />
      <CtaBanner
        title="Start funding Africa’s next research"
        highlight="breakthrough."
        description="Join institutions already using Nnyocha to discover credible research and deploy capital with confidence."
        cta={{ href: site.bookingUrl, label: "Book a call" }}
      />
      <Faq />
    </>
  );
}
