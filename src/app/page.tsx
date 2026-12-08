import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { FounderNote } from "@/components/FounderNote";
import { JsonLd } from "@/components/JsonLd";
import { HomeHero } from "@/components/home/HomeHero";
import { ProblemSection } from "@/components/home/ProblemSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Stakeholders } from "@/components/home/Stakeholders";
import { WhyDifferent } from "@/components/home/WhyDifferent";
import { faqs, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ description: site.description, path: "/" });

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <HomeHero />
      <ProblemSection />
      <Stakeholders />
      <HowItWorks />
      <WhyDifferent />
      <FounderNote />
      <CtaBanner
        title="Start funding Africa’s next research"
        highlight="breakthrough."
        description="Join institutions already using Nnyocha to discover credible research and deploy capital with confidence."
        cta={{ href: site.bookingUrl, label: "Book a call" }}
        secondary={{ href: "/funders", label: "Explore for funders" }}
      />
      <Faq />
    </>
  );
}
