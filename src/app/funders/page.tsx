import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { FundersHero } from "@/components/heroes";
import { Breadcrumbs, FeatureGrid, Steps } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { FounderNote } from "@/components/FounderNote";
import { Icon, type IconName } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion";
import { site } from "@/lib/site";

const description =
  "Discover credible, pre-vetted African research, make informed funding decisions, and track the impact of every investment with milestone-based escrow and reporting dashboards.";

export const metadata: Metadata = pageMetadata({
  title: "For Funders: Find Credible Research, Fund with Confidence",
  description,
  path: "/funders",
  socialTitle: "Nnyocha for Funders",
});

const features: { title: string; body: string; icon: IconName }[] = [
  { title: "Due diligence support", body: "Every project is reviewed before it reaches you.", icon: "shield" },
  { title: "Research verification", body: "Methodology, credentials, and institutional affiliation confirmed.", icon: "badge" },
  { title: "Research matching", body: "Mandates matched to opportunities and not the other way around.", icon: "target" },
  { title: "Escrow & milestone disbursement", body: "Capital moves only when milestones are met.", icon: "lock" },
  { title: "Reporting dashboards", body: "Track every project in your portfolio in one place.", icon: "chart" },
  { title: "Portfolio insights", body: "Aggregated impact data across your funded research.", icon: "pie" },
  { title: "Compliance support", body: "Frameworks that work across jurisdictions.", icon: "scale" },
  { title: "IP governance", body: "Clear ownership structures from the start.", icon: "key" },
];

const benefits: { title: string; body: string; icon: IconName }[] = [
  { title: "Discover Credible Research", body: "Access high-potential research that aligns with your funding priorities, all in one place.", icon: "search" },
  { title: "Fund With Confidence", body: "Make informed funding decisions with trusted evaluations and project insights.", icon: "shield" },
  { title: "Measure Real Impact", body: "Track progress and outcomes to understand the value your funding creates.", icon: "trend" },
];

const steps = [
  { title: "Tell us your mandate", body: "Geography, theme, stage, and ticket size." },
  { title: "Receive a curated pipeline", body: "Get pre-vetted research opportunities that fit your priorities." },
  { title: "Review and select", body: "Ask questions and select the projects that fit." },
  { title: "Release funds and track", body: "Track milestones and outcomes through your dashboard." },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Research funding infrastructure for funders",
  serviceType: "Research due diligence, matching and milestone-based disbursement",
  provider: { "@id": `${site.url}/#organization` },
  areaServed: "Africa",
  description,
};

export default function FundersPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Funders", path: "/funders" }]} />
      <JsonLd data={serviceSchema} />
      <FundersHero />

      <section aria-labelledby="help-title" className="bg-leaf-50/70 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading
            id="help-title"
            eyebrow="How We Help Funders"
            title="We bring everything you need to fund confidently"
            align="center"
          />
          <div className="mt-14">
            <FeatureGrid
              columns={4}
              items={features.map((f) => ({ ...f, icon: <Icon name={f.icon} /> }))}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1180px] items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="benefits-title"
              eyebrow="Core Benefits"
              title="Nnyocha is the best fit for every funder"
              intro="A premium funder-matching platform built for clarity, confidence, and measurable impact."
            />
            <div className="mt-8">
              <Button href={site.bookingUrl} variant="ember" arrow>
                Book a call
              </Button>
            </div>
          </div>
          <Stagger className="grid gap-5" stagger={0.12}>
            {benefits.map((b, i) => (
              <StaggerItem
                as="article"
                key={b.title}
                className={`group flex gap-6 rounded-[24px] p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1.5 sm:p-9 ${
                  ["bg-forest-800 text-white", "bg-leaf-100 text-ink", "bg-white text-ink ring-1 ring-line"][i]
                }`}
              >
                <span
                  className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-transform duration-500 group-hover:rotate-[-8deg] ${
                    ["bg-leaf-500 text-white", "bg-forest-800 text-leaf-400", "bg-ember-500 text-white"][i]
                  }`}
                >
                  <Icon name={b.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl">{b.title}</h3>
                  <p className={`mt-2 text-[15px] leading-relaxed ${i === 0 ? "text-white/75" : "text-mute"}`}>{b.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="steps-title" className="scroll-mt-28 px-4 sm:px-6">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-forest-900 px-6 py-16 sm:rounded-[40px] sm:px-12 sm:py-24">
          <div aria-hidden className="grid-lines absolute inset-0" />
          <div aria-hidden className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-leaf-500/20 blur-[100px]" />
          <div className="relative">
            <SectionHeading
              id="steps-title"
              eyebrow="How It Works"
              title="Steps to funding your first research"
              light
            />
            <div className="mt-14">
              <Steps steps={steps} dark />
            </div>
          </div>
        </div>
      </section>

      <div id="book-a-call" className="scroll-mt-28">
        <CtaBanner
          title="Start funding Africa’s next research"
          highlight="breakthrough."
          description="Join institutions already using Nnyocha to discover credible research and deploy capital with confidence."
          cta={{ href: site.bookingUrl, label: "Book a call" }}
        />
      </div>
      <FounderNote />
      <Faq />
    </>
  );
}
