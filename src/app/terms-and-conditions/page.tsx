import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

const description =
  "The terms that govern your use of Nnyocha's website, platform and services as a researcher, funder, mentor or visitor.";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description,
  path: "/terms-and-conditions",
  socialTitle: "Nnyocha Terms & Conditions",
});

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

const sections = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    body: (
      <p>
        These Terms &amp; Conditions (&ldquo;Terms&rdquo;) form an agreement between you and Nnyocha
        (&ldquo;Nnyocha&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) for your use of nnyocha.com and the Nnyocha platform
        and services (the &ldquo;Services&rdquo;). By using the Services you agree to these Terms and to our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>. If you are using the Services for an organisation, you confirm
        you are authorised to accept these Terms on its behalf.
      </p>
    ),
  },
  {
    id: "the-services",
    title: "About the Services",
    body: (
      <p>
        Nnyocha is research infrastructure that helps researchers, funders, mentors and institutions discover and work with
        one another. We review and evaluate research, match projects with funders and mentors, and support milestone-based
        funding and reporting. Nnyocha is not a lender, investment adviser or grant-maker, and we do not guarantee that any
        project will be funded or that any funding will produce a particular result.
      </p>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility and accounts",
    body: (
      <ul>
        <li>You must be at least 18 years old and able to enter into a binding contract.</li>
        <li>You must provide accurate, current information and keep it up to date.</li>
        <li>You are responsible for keeping your login details confidential and for all activity under your account.</li>
        <li>We may decline, suspend or close accounts that breach these Terms or put the ecosystem at risk.</li>
      </ul>
    ),
  },
  {
    id: "researchers",
    title: "Researchers",
    body: (
      <ul>
        <li>You confirm that you have the right to submit your research and that your submissions are accurate and not misleading.</li>
        <li>You agree that we may share summaries and briefs of your project with relevant funders and mentors to support matching.</li>
        <li>Our evaluation and feedback are provided in good faith but are opinions, not guarantees of funding.</li>
        <li>If funded, you agree to deliver milestones and reports as set out in your funding agreement.</li>
      </ul>
    ),
  },
  {
    id: "funders",
    title: "Funders",
    body: (
      <ul>
        <li>Due diligence and verification support help inform your decisions, but funding decisions remain yours alone.</li>
        <li>You agree to keep researcher materials confidential and use them only to assess and manage funding opportunities.</li>
        <li>Funds released through milestone-based escrow are governed by the specific funding and escrow agreements you sign.</li>
        <li>You are responsible for your own legal, tax and regulatory compliance in connection with any funding.</li>
      </ul>
    ),
  },
  {
    id: "mentors",
    title: "Mentors",
    body: (
      <ul>
        <li>You agree to share guidance in good faith and within your areas of expertise.</li>
        <li>You will keep researchers&rsquo; unpublished work confidential and will not use it for your own benefit.</li>
        <li>Mentors are not employees or agents of Nnyocha, and mentorship does not create a professional advisory relationship with Nnyocha.</li>
      </ul>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    body: (
      <>
        <p>
          <strong>Your research is yours.</strong> Researchers retain full ownership of their intellectual property. Nnyocha
          claims no rights over submitted or funded research. You grant us a limited, non-exclusive licence to host, review,
          summarise and share your submissions only as needed to provide the Services. Commercialisation terms are agreed
          directly between the researcher and the funder.
        </p>
        <p>
          The Nnyocha name, logo, website design and platform software belong to Nnyocha and its licensors. You may not copy,
          modify or use them without our written permission.
        </p>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Submit false, plagiarised or fabricated research, credentials or information.</li>
          <li>Use the Services for fraud, money laundering or any unlawful purpose.</li>
          <li>Contact other users to solicit funds or services outside agreed processes in a misleading way.</li>
          <li>Scrape, reverse engineer, disrupt or attempt to gain unauthorised access to the Services.</li>
          <li>Upload malware or content that is harmful, defamatory or infringes the rights of others.</li>
        </ul>
      </>
    ),
  },
  {
    id: "fees",
    title: "Fees and payments",
    body: (
      <p>
        Some Services may carry fees, which will be agreed with you in writing before they apply. Escrow and disbursements
        may be handled by third-party payment providers whose own terms also apply.
      </p>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services",
    body: (
      <p>
        The Services may link to or integrate with third-party tools such as Cal.com and Substack. We are not responsible for
        their content or practices, and your use of them is subject to their terms.
      </p>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    body: (
      <p>
        The Services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the extent permitted by law, we make
        no warranties of any kind, including about the accuracy of user-submitted information, the outcome of any research,
        or the availability of funding.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent permitted by law, Nnyocha will not be liable for indirect, incidental, special or consequential losses,
        or for loss of profits, data or opportunity. Our total liability for any claim relating to the Services is limited to
        the fees you paid us in the twelve months before the claim arose, or CAD $100 if you paid no fees.
      </p>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnity",
    body: (
      <p>
        You agree to indemnify Nnyocha against claims, losses and expenses arising from your breach of these Terms, your
        submissions, or your misuse of the Services.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension and termination",
    body: (
      <p>
        You may stop using the Services at any time. We may suspend or end your access if you breach these Terms or if
        required by law. Sections that by their nature should survive termination, including intellectual property,
        disclaimers and limitation of liability, will survive.
      </p>
    ),
  },
  {
    id: "governing-law",
    title: "Governing law",
    body: (
      <p>
        These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada applicable there. The
        courts of Toronto, Ontario will have exclusive jurisdiction, unless mandatory local law gives you the right to bring
        proceedings elsewhere.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    body: (
      <p>
        We may update these Terms from time to time. We will post changes on this page and update the date above. Continuing
        to use the Services after changes take effect means you accept the updated Terms.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Questions about these Terms? Contact Nnyocha at {site.address.full}, Canada, or email {mail}.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms-and-conditions"
      updated="December 8, 2026"
      intro="The rules of the road for using Nnyocha, written to keep our ecosystem fair, safe and trusted for everyone."
      sections={sections}
    />
  );
}
