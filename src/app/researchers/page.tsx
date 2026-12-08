import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { ResearchersHero } from "@/components/heroes";
import { Breadcrumbs, FeatureGrid, Steps } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Icon, type IconName } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";

const description =
  "Nnyocha helps African researchers access funding, mentorship, and the visibility needed to take their work from idea to impact. Create a verified profile and get matched with funders.";

export const metadata: Metadata = pageMetadata({
  title: "For Researchers: Get Your Research Seen and Funded",
  description,
  path: "/researchers",
  socialTitle: "Nnyocha for Researchers",
});

const benefits: { title: string; body: string; icon: IconName }[] = [
  { title: "Quick visibility", body: "Your research profile is seen by funders looking for exactly what you do.", icon: "eye" },
  { title: "Build credibility", body: "A verified Nnyocha profile signals quality to every partner you meet.", icon: "badge" },
  { title: "Find collaborators", body: "Connect with researchers, mentors, and institutions across the continent.", icon: "users" },
  { title: "Track your progress", body: "One dashboard for your projects, milestones, and impact data.", icon: "chart" },
];

const offerings: { title: string; body: string; icon: IconName }[] = [
  { title: "Matched funding", body: "Opportunities matched to your research area and stage.", icon: "coin" },
  { title: "Real visibility", body: "Seen by funders who are actively looking for work like yours.", icon: "eye" },
  { title: "Mentorship", body: "From experienced researchers and industry practitioners.", icon: "compass" },
  { title: "Connections", body: "To institutions, collaborators, and partners.", icon: "link" },
  { title: "Structured path", body: "For career development within the research ecosystem.", icon: "ladder" },
  { title: "Community", body: "A network of African researchers sharing knowledge, opportunities, and support.", icon: "globe" },
];

const steps = [
  { title: "Create your researcher profile", body: "Share your work, credentials, and research focus." },
  { title: "Submit your research", body: "Apply through our structured application." },
  { title: "Receive expert feedback", body: "Our review team gives feedback whether or not you progress." },
  { title: "Get matched", body: "Connect with funders and mentors aligned to your work." },
];

export default function ResearchersPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Researchers", path: "/researchers" }]} />
      <ResearchersHero />

      <section aria-labelledby="benefits-title" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading id="benefits-title" eyebrow="Benefits" title="Why Researchers Choose NNYOCHA" align="center" />
          <div className="mt-14">
            <FeatureGrid columns={4} items={benefits.map((b) => ({ ...b, icon: <Icon name={b.icon} /> }))} />
          </div>
        </div>
      </section>

      <section aria-labelledby="offer-title" className="px-4 sm:px-6">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-leaf-100 px-6 py-16 sm:rounded-[40px] sm:px-12 sm:py-24">
          <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/60 blur-3xl" />
          <div className="relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeading
                id="offer-title"
                eyebrow="How we solved the gap"
                title="Everything You Need to Move Your Research Forward"
              />
              <div className="mt-8">
                <Button href="#waitlist" variant="leaf" arrow>
                  Join as a Researcher
                </Button>
              </div>
            </div>
            <Stagger className="grid gap-4 sm:grid-cols-2" stagger={0.08}>
              {offerings.map((o) => (
                <StaggerItem
                  as="article"
                  key={o.title}
                  className="group rounded-[22px] bg-white p-6 transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-35px_rgba(15,31,8,0.5)]"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-forest-800 text-leaf-400 transition-colors duration-300 group-hover:bg-leaf-500 group-hover:text-white">
                    <Icon name={o.icon} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-tight">{o.title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-mute">{o.body}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="steps-title" className="scroll-mt-28 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading
            id="steps-title"
            eyebrow="How It Works"
            title="From profile to funded, a clear, supported path"
          />
          <div className="mt-14">
            <Steps steps={steps} />
          </div>
        </div>
      </section>

      <Faq />

      <section id="waitlist" aria-labelledby="waitlist-title" className="scroll-mt-28 px-4 pb-16 sm:px-6 sm:pb-24">
        <div className="hero-surface relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] px-6 py-16 sm:rounded-[40px] sm:px-12 sm:py-20">
          <div aria-hidden className="grid-lines absolute inset-0" />
          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="text-white">
              <Reveal y={12}>
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium ring-1 ring-white/15">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember-500" /> Join the waitlist
                </p>
              </Reveal>
              <h2 id="waitlist-title" className="font-display mt-5 text-[clamp(2rem,4vw,3rem)]">
                <SplitText text="Your Research Has the Potential. Let’s Help It Reach the Right People." inView stagger={0.04} />
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/75">
                  Be among the first researchers on Nnyocha. Tell us about your work and we&rsquo;ll reach out as we open new cohorts.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.15} y={40}>
              <WaitlistForm
                role="Researcher"
                submitLabel="Join as a Researcher"
                fields={[
                  { name: "name", label: "Full name", required: true, placeholder: "Dr. Ada Obi" },
                  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@university.edu" },
                  { name: "institution", label: "Institution", placeholder: "University or research institute" },
                  { name: "field", label: "Research field", required: true, placeholder: "e.g. Agri-tech, Public health" },
                  { name: "summary", label: "Tell us about your research", textarea: true, placeholder: "A short summary of the problem you're solving and your stage." },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
