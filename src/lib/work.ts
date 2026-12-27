import raw from "@/content/case-studies.json";

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  link: string;
  stats: { value: string; label: string }[];
  sections: { title: string; body: string[] }[];
};

export const caseStudies = raw as CaseStudy[];
export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export type Project = {
  id: string;
  client: string;
  name: string;
  audience: string;
  category: string;
  outcome: string;
  image: string;
  imageFit: "cover" | "contain";
  href: string;
  external: boolean;
  motif: string;
  short: string;
  headline: string;
  steps: { stage: string; text: string }[];
  note: string;
  cta: string;
};

export const projects: Project[] = [
  {
    id: "neemans",
    client: "Neeman's",
    name: "DTC Footwear",
    audience: "D2C and e-commerce",
    category: "Web / E-commerce",
    outcome: "65% more conversions",
    image: "/work/neemans.png",
    imageFit: "contain",
    href: "/work/neemans",
    external: false,
    motif: "65%",
    short: "A leaking checkout, fixed in 8 weeks.",
    headline: "A mobile checkout that was losing orders, diagnosed from data and fixed without a redesign.",
    steps: [
      { stage: "Audit", text: "200+ sessions reviewed" },
      { stage: "Finding", text: "7-field form stalls mobile" },
      { stage: "Fix", text: "Cut to 4 fields" },
      { stage: "Result", text: "65% more conversions" },
    ],
    note: "Mobile cart abandonment dropped from 81% to 54%.",
    cta: "Read the Neeman's story",
  },
  {
    id: "shanty",
    client: "Shanty",
    name: "LGBTQ+ Connections",
    audience: "Social apps",
    category: "Mobile App / Social",
    outcome: "100K+ downloads · 4.6★",
    image: "/work/shanty.png",
    imageFit: "contain",
    href: "/work/shanty",
    external: false,
    motif: "100K+",
    short: "Figma file to 100K+ downloads.",
    headline: "An app that had to feel safe before it could feel social, shipped in 6 weeks.",
    steps: [
      { stage: "Research", text: "12 user interviews" },
      { stage: "Onboarding", text: "9 steps cut to 4" },
      { stage: "MVP", text: "Shipped in 6 weeks" },
      { stage: "Result", text: "100K+ downloads, 4.6★" },
    ],
    note: "68% of installs completed a profile.",
    cta: "Read the Shanty story",
  },
  {
    id: "logistifie",
    client: "Logistifie",
    name: "Dispatch Software",
    audience: "Logistics",
    category: "Web Platform / Logistics",
    outcome: "30+ hours saved per week",
    image: "/work/logistifie.png",
    imageFit: "contain",
    href: "/work/logistifie",
    external: false,
    motif: "30+h",
    short: "Fleet dispatch without the spreadsheets.",
    headline: "WhatsApp groups and spreadsheets replaced by one real-time dispatch platform.",
    steps: [
      { stage: "Dispatch", text: "Live job board" },
      { stage: "Drivers", text: "Offline-first app" },
      { stage: "Customers", text: "Tracking link per job" },
      { stage: "Billing", text: "Generated on completion" },
    ],
    note: "Status calls dropped by 80% in the first week.",
    cta: "Read the Logistifie story",
  },
  {
    id: "zocialone",
    client: "ZocialOne",
    name: "AI Marketing App",
    audience: "AI products",
    category: "Mobile App / AI SaaS",
    outcome: "1L+ downloads",
    image: "/work/zocialone.webp",
    imageFit: "cover",
    href: "https://play.google.com/store/apps/details?id=com.sociallone.sociallone",
    external: true,
    motif: "1L+",
    short: "AI marketing, past 1 lakh downloads.",
    headline: "An AI-powered marketing app that crossed 1 lakh downloads.",
    steps: [
      { stage: "Product", text: "AI marketing app" },
      { stage: "Platform", text: "Mobile, AI SaaS" },
      { stage: "Result", text: "1L+ downloads" },
    ],
    note: "Available on Google Play.",
    cta: "View on Google Play",
  },
];
