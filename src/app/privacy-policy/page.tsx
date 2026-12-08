import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

const description =
  "How Nnyocha collects, uses, shares and protects personal information from researchers, funders, mentors and visitors.";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description,
  path: "/privacy-policy",
  socialTitle: "Nnyocha Privacy Policy",
});

const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;

const sections = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          Nnyocha (&ldquo;Nnyocha&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;) operates a research
          infrastructure platform that connects African researchers, funders, mentors and institutions. Our registered
          office is at {site.address.full}, Canada.
        </p>
        <p>
          This Privacy Policy explains how we handle personal information when you visit{" "}
          <Link href="/">nnyocha.com</Link>, join a waitlist, book a call, or use our platform and services (together, the
          &ldquo;Services&rdquo;). If you have questions, contact us at {mail}.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information we collect",
    body: (
      <>
        <h3>Information you give us</h3>
        <ul>
          <li><strong>Contact and account details:</strong> name, email address, organisation, role and country.</li>
          <li><strong>Researcher information:</strong> research profile, credentials, institutional affiliation, project summaries, proposals, budgets and milestone reports you submit.</li>
          <li><strong>Funder information:</strong> funding mandate, thematic and geographic priorities, ticket size and the details needed to set up escrow or disbursements.</li>
          <li><strong>Mentor information:</strong> areas of expertise, availability, professional background and mentoring notes.</li>
          <li><strong>Communications:</strong> messages, feedback and anything you share when you email us or book a call.</li>
        </ul>
        <h3>Information collected automatically</h3>
        <ul>
          <li>Device and usage data such as browser type, pages visited, referring pages and approximate location derived from your IP address.</li>
          <li>Cookies and similar technologies that keep the site working and help us understand how it is used (see section 7).</li>
        </ul>
        <h3>Information from third parties</h3>
        <p>
          We may receive information from scheduling tools (such as Cal.com when you book a call), institutions that
          verify a researcher&rsquo;s affiliation, payment and escrow providers, and publicly available professional sources.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How we use your information",
    body: (
      <ul>
        <li>To create and manage profiles and provide the Services.</li>
        <li>To review and evaluate research submissions and provide written feedback.</li>
        <li>To match researchers with relevant funders and mentors based on mandate, field and stage.</li>
        <li>To verify credentials, perform due diligence and support compliance obligations.</li>
        <li>To administer milestone-based escrow, disbursements and reporting.</li>
        <li>To communicate with you, including service updates and, where permitted, news about Nnyocha.</li>
        <li>To secure, maintain and improve our platform and understand how it is used.</li>
        <li>To comply with legal obligations and enforce our <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>.</li>
      </ul>
    ),
  },
  {
    id: "legal-bases",
    title: "Legal bases for processing",
    body: (
      <p>
        Depending on where you are, we rely on your consent, the performance of a contract with you, our legitimate
        interests in operating and improving a trusted research ecosystem, and compliance with legal obligations. Where we
        rely on consent, you may withdraw it at any time.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "How we share information",
    body: (
      <>
        <p>We do not sell your personal information. We share it only as needed to deliver the Services:</p>
        <ul>
          <li><strong>Between platform participants:</strong> when a researcher is matched, a summary or brief of their project is shared with relevant funders and mentors. Funders&rsquo; mandates may be shared with matched researchers in summary form.</li>
          <li><strong>Service providers:</strong> hosting, analytics, email, scheduling, payment and escrow partners who process data on our behalf under contractual safeguards.</li>
          <li><strong>Institutions:</strong> to verify affiliations or credentials, where you have asked us to or agreed.</li>
          <li><strong>Legal and safety:</strong> where required by law, or to protect the rights, property or safety of Nnyocha, our users or others.</li>
          <li><strong>Business transfers:</strong> in connection with a merger, acquisition or sale of assets, subject to this Policy.</li>
        </ul>
      </>
    ),
  },
  {
    id: "research-ip",
    title: "Your research and intellectual property",
    body: (
      <p>
        Researchers retain full ownership of their intellectual property. We use the research materials you submit only to
        evaluate, match and support your project, and we share them with funders and mentors on a need-to-know basis.
        Nnyocha claims no rights over submitted or funded research.
      </p>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    body: (
      <p>
        We use essential cookies to operate the site and, where permitted, analytics cookies to understand usage. You can
        control cookies through your browser settings. Blocking some cookies may affect how the site works.
      </p>
    ),
  },
  {
    id: "international-transfers",
    title: "International transfers",
    body: (
      <p>
        We are based in Canada and work with participants across Africa and beyond, so your information may be processed in
        countries other than your own. When we transfer data internationally we take steps to protect it in line with
        applicable laws, such as Canada&rsquo;s PIPEDA, Nigeria&rsquo;s Data Protection Act, South Africa&rsquo;s POPIA,
        Kenya&rsquo;s Data Protection Act and, where relevant, the EU and UK GDPR.
      </p>
    ),
  },
  {
    id: "retention",
    title: "Data retention",
    body: (
      <p>
        We keep personal information for as long as your account is active or as needed to provide the Services, meet
        reporting obligations to funders, resolve disputes and comply with law. When information is no longer needed we
        delete or anonymise it.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        We use administrative, technical and physical safeguards, including encryption in transit and access controls, to
        protect your information. No system is completely secure, so please use a strong password and tell us promptly if you
        suspect unauthorised access.
      </p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>Subject to applicable law, you may have the right to:</p>
        <ul>
          <li>Access the personal information we hold about you.</li>
          <li>Correct inaccurate or incomplete information.</li>
          <li>Request deletion of your information.</li>
          <li>Object to or restrict certain processing, including direct marketing.</li>
          <li>Receive a portable copy of your information.</li>
          <li>Withdraw consent and lodge a complaint with your local data protection authority.</li>
        </ul>
        <p>To exercise any of these rights, email {mail}. We may need to verify your identity first.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        The Services are intended for adults and are not directed to anyone under 18. We do not knowingly collect personal
        information from children.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. We will post the new version on this page and update the date
        above, and where changes are significant we will let you know.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <p>
        Nnyocha, {site.address.full}, Canada. Email: {mail}.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated="December 8, 2026"
      intro="Your trust matters. This policy explains what information we collect, why we collect it, and the choices you have."
      sections={sections}
    />
  );
}
