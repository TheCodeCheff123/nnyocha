export const site = {
  name: "Nnyocha",
  legalName: "Nnyocha",
  url: "https://www.nnyocha.com",
  tagline: "Africa's trusted research infrastructure",
  description:
    "Nnyocha is Africa's trusted research infrastructure, connecting researchers, funders, mentors, and institutions to accelerate discovery, funding, commercialization, and measurable impact.",
  email: "hello@nnyocha.com",
  bookingUrl: "https://cal.com/nnyocha/introductory-call",
  blogUrl: "https://substack.com/@nnyocha",
  address: {
    street: "66 Wellington Street West, Suite 4100",
    city: "Toronto",
    region: "ON",
    postalCode: "M5K 1B7",
    country: "CA",
    full: "66 Wellington Street West, Suite 4100 Toronto, ON M5K 1B7",
  },
  socials: {
    instagram: "https://www.instagram.com/nnyocha_hub",
    linkedin: "https://www.linkedin.com/company/nnyocha/",
    x: "https://x.com/nnyocha_hub",
  },
  twitterHandle: "@nnyocha_hub",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/funders", label: "Funders" },
  { href: "/mentors", label: "Mentors" },
  { href: "/researchers", label: "Researchers" },
] as const;

export const faqs = [
  {
    q: "What is Nnyocha?",
    a: "Nnyocha is a research infrastructure platform connecting African researchers, funders and mentors through a trusted, structured ecosystem. We make it easier for high-quality research to be discovered, evaluated and funded.",
  },
  {
    q: "Who can join?",
    a: "Nnyocha is open to African researchers at any career stage, institutional and individual funders, experienced mentors, and organisational partners who want to strengthen the research ecosystem.",
  },
  {
    q: "How are projects evaluated?",
    a: "Every submission goes through a structured review covering research quality, methodology, impact potential and fundability. Projects that pass are summarised in a brief and matched to relevant funders; projects that don't progress receive written feedback.",
  },
  {
    q: "How do funders participate?",
    a: "Funders set their mandate and receive a curated pipeline of pre-vetted opportunities. Capital is deployed through milestone-based escrow, with structured reporting at every stage.",
  },
  {
    q: "How is intellectual property protected?",
    a: "Researchers retain full ownership of their intellectual property. Nnyocha claims no rights over submitted or funded research, and commercialisation terms are agreed directly between the researcher and the funder.",
  },
  {
    q: "Can organizations partner with Nnyocha?",
    a: "Yes. We partner with universities, research institutes, funding consortia and development organisations. Reach out to hello@nnyocha.com to start a conversation.",
  },
] as const;

export const founderNote =
  "We built Nnyocha out of a simple frustration: Exceptional African researchers with real solutions were being overlooked, not because they lacked merit, but because the pathways to funding were slow, fragmented, and unclear. Nnyocha exists to fix that gap.";
