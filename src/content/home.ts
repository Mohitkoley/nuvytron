export const stats = [
  { value: "219+", label: "Projects completed" },
  { value: "125+", label: "Happy clients" },
  { value: "5+", label: "Years of experience" },
  { value: "93%", label: "Avg. conversion increase" },
];

export const bottlenecks = [
  { title: "The site isn't selling", body: "You've got a product worth selling, but your website is not selling it." },
  { title: "Ad spend is a guess", body: "You're paying for ads but cannot tell which channel is actually working." },
  { title: "Looks fine, converts badly", body: "You hired a developer and got a site that looks fine but converts badly." },
  { title: "Still waiting on quotes", body: "You've been waiting on agency quotes instead of shipping improvements." },
];

export const testimonials = [
  {
    quote:
      "They delivered our dispatch software on time and under budget. The fleet automation has saved us 30+ hours per week in manual work. Best tech partner we have worked with.",
    name: "Arjun Mehta",
    company: "Logistifie",
  },
  {
    quote:
      "The Google Ads campaigns they managed generated 120% more qualified leads while reducing our cost per acquisition by 40%. Highly recommended!",
    name: "James Rodriguez",
    company: "TechFlow SaaS",
  },
  {
    quote:
      "Their branding work completely elevated our brand. We saw immediate recognition improvements and a 40% increase in brand recall among our target audience.",
    name: "Emily Chen",
    company: "GreenVita Health",
  },
  {
    quote:
      "From page 5 to #1 on Google for our most competitive keywords. The SEO results have been nothing short of extraordinary. Game-changing partnership.",
    name: "Michael Foster",
    company: "LegalEdge Partners",
  },
];

export const plans = [
  {
    name: "Starter",
    price: "₹4,999",
    period: "/mo",
    blurb: "For small businesses ready to build a real online presence.",
    features: ["Landing page design", "Basic SEO setup", "Monthly analytics report", "Email support"],
  },
  {
    name: "Growth",
    price: "₹14,999",
    period: "/mo",
    blurb: "Scale faster with performance marketing and a full web presence.",
    features: [
      "Full website design",
      "Advanced SEO optimization",
      "Google Ads setup & management",
      "Monthly strategy calls",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Pro",
    price: "₹29,999",
    period: "/mo",
    blurb: "Full-stack growth engine for brands serious about scaling.",
    features: [
      "Full marketing package",
      "SEO + Google Ads + Meta Ads",
      "Conversion rate optimization",
      "Branding & creative design",
      "Dedicated account manager",
      "24/7 support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    blurb: "Tailored solutions for large organizations with complex requirements and dedicated SLAs.",
    features: [
      "Custom infrastructure architecture",
      "Enterprise-grade security & compliance (SOC2, ISO)",
      "Custom SLAs & uptime guarantees",
      "On-premise & hybrid cloud deployments",
      "Dedicated DevOps & engineering team",
      "Quarterly business reviews",
    ],
  },
];

export const planNames = plans.map((p) => p.name);

export const team = [
  { name: "Saraswati Pandey", role: "CEO & Founder", initials: "SP" },
  { name: "Mohit Koley", role: "Co-Founder", initials: "MK" },
  { name: "Kritika Dixit", role: "Business Growth Manager", initials: "KD" },
];

export const values = [
  { title: "Results-driven", body: "Every strategy is backed by data and designed to deliver measurable outcomes for your business." },
  { title: "Client-centric", body: "We treat your business like our own, building long-term partnerships based on trust and transparency." },
  { title: "Industry expertise", body: "Our team brings experience across diverse industries and marketing disciplines." },
  { title: "Continuous growth", body: "We stay ahead of trends, constantly refining our methods to keep you ahead of the competition." },
];
