import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { MentorsHero } from "@/components/heroes";
import { Breadcrumbs, Steps } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Icon, type IconName } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";
import { WaitlistForm } from "@/components/WaitlistForm";
import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";

const description =
  "Become a Nnyocha mentor. Join experienced researchers, industry practitioners, and innovation leaders guiding Africa's next research breakthroughs through structured mentorship.";

export const metadata: Metadata = pageMetadata({
  title: "For Mentors: Help Shape Africa’s Next Research Breakthroughs",
  description,
  path: "/mentors",
  socialTitle: "Become a Nnyocha Mentor",
});

const benefits: { title: string; body: string; icon: IconName }[] = [
  { title: "Multiply your impact", body: "Your researchers shape their fields and communities.", icon: "sprout" },
  { title: "Share your expertise", body: "Structured engagements that respect your time and experience.", icon: "book" },
  { title: "Leave a lasting legacy", body: "A portfolio of mentored researchers that grows over time.", icon: "heart" },
  { title: "Expand your network", body: "Connect with funders, institutions, and peers across the continent.", icon: "globe" },
];

const duties = [
  "Review research proposals and provide constructive feedback.",
  "Offer technical guidance on methodology and research design.",
  "Support researchers in becoming funding-ready.",
  "Advise on publication strategy and academic positioning.",
  "Connect researchers to relevant networks and collaborators.",
  "Coach presentation and communication skills.",
  "Share industry insights and real-world application perspectives.",
  "Support pathways toward commercialisation where relevant.",
];

const whoCanMentor: { title: string; body: string; icon: IconName }[] = [
  { title: "Experienced researchers", body: "Senior academics and principal investigators with a track record of published, funded work.", icon: "flask" },
  { title: "University faculty", body: "Lecturers and supervisors who already guide emerging researchers.", icon: "book" },
  { title: "Industry scientists", body: "Practitioners who bring real-world application and technical depth.", icon: "spark" },
  { title: "Entrepreneurs & innovators", body: "Founders and leaders who know the path from research to market.", icon: "bolt" },
];

const steps = [
  { title: "Create your mentor profile", body: "Share your expertise, availability, and areas of focus." },
  { title: "Get matched", body: "Meet researchers whose work aligns with your background." },
  { title: "Guide with structure", body: "Support researchers through milestone-based engagements." },
  { title: "See your impact", body: "Track your contributions and the impact of your mentorship over time." },
];

export default function MentorsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Mentors", path: "/mentors" }]} />
      <MentorsHero />

      <section aria-labelledby="benefits-title" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading id="benefits-title" eyebrow="Benefits" title="Mentor with purpose. Leave a lasting mark." align="center" />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {benefits.map((b, i) => (
              <StaggerItem
                as="article"
                key={b.title}
                className={`group relative overflow-hidden rounded-[24px] p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-2 ${
                  ["bg-forest-800 text-white", "bg-leaf-100", "bg-gold-500", "bg-white ring-1 ring-line"][i]
                }`}
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 ${
                    ["bg-leaf-500 text-white", "bg-forest-800 text-leaf-400", "bg-forest-900 text-gold-500", "bg-ember-500 text-white"][i]
                  }`}
                >
                  <Icon name={b.icon} className="h-6 w-6" />
                </span>
                <h3 className="font-display mt-10 text-xl">{b.title}</h3>
                <p className={`mt-2 text-[14.5px] leading-relaxed ${i === 0 ? "text-white/75" : "text-ink/70"}`}>{b.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section aria-labelledby="do-title" className="px-4 sm:px-6">
        <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-forest-900 px-6 py-16 text-white sm:rounded-[40px] sm:px-12 sm:py-24">
          <div aria-hidden className="grid-lines absolute inset-0" />
          <div aria-hidden className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-leaf-500/20 blur-[100px]" />
          <div className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <SectionHeading
                id="do-title"
                eyebrow="What Mentors Do"
                title="Share your expertise where it counts"
                intro="Share your expertise through structured mentorship designed to create lasting impact."
                light
              />
              <div className="mt-8">
                <Button href="#mentor-waitlist" variant="ember" arrow>
                  Become a Mentor
                </Button>
              </div>
            </div>
            <Stagger as="ul" className="grid gap-3 sm:grid-cols-2" stagger={0.06}>
              {duties.map((d, i) => (
                <StaggerItem
                  as="li"
                  key={d}
                  className="group flex gap-4 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.1]"
                >
                  <span className="font-display text-sm text-leaf-400">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[15px] leading-relaxed text-white/85">{d}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section aria-labelledby="who-title" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading id="who-title" eyebrow="Who We’re Looking For" title="Who can mentor" align="center" />
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {whoCanMentor.map((w) => (
              <StaggerItem
                as="article"
                key={w.title}
                className="group rounded-[24px] bg-white p-7 text-center ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-2 hover:shadow-[0_30px_60px_-35px_rgba(15,31,8,0.5)]"
              >
                <span className="relative mx-auto grid h-20 w-20 place-items-center">
                  <span aria-hidden className="absolute inset-0 rounded-full bg-leaf-100 transition-transform duration-500 group-hover:scale-110" />
                  <span aria-hidden className="absolute inset-3 rounded-full bg-leaf-400/40" />
                  <span className="relative grid h-11 w-11 place-items-center rounded-full bg-forest-700 text-white">
                    <Icon name={w.icon} />
                  </span>
                </span>
                <h3 className="mt-6 text-[17px] font-semibold tracking-tight">{w.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{w.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="steps-title" className="scroll-mt-28 bg-leaf-50/70 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <SectionHeading
            id="steps-title"
            eyebrow="How It Works"
            title="Structured from the start, so you can focus on what matters."
          />
          <div className="mt-14">
            <Steps steps={steps} />
          </div>
        </div>
      </section>

      <Faq />

      <section id="mentor-waitlist" aria-labelledby="waitlist-title" className="scroll-mt-28 px-4 pb-16 sm:px-6 sm:pb-24">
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
                <SplitText text="Help build the next generation of African research leaders." inView stagger={0.04} />
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/75">
                  Tell us about your expertise and availability. We&rsquo;ll match you with researchers whose work fits your background.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.15} y={40}>
              <WaitlistForm
                role="Mentor"
                submitLabel="Become a Mentor"
                fields={[
                  { name: "name", label: "Full name", required: true, placeholder: "Your name" },
                  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@organisation.com" },
                  { name: "organisation", label: "Organisation / role", placeholder: "e.g. Professor, University of Lagos" },
                  { name: "expertise", label: "Areas of expertise", required: true, placeholder: "e.g. Biotech, grant writing" },
                  { name: "availability", label: "Availability & how you'd like to help", textarea: true, placeholder: "Hours per month, preferred engagement type…" },
                ]}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
