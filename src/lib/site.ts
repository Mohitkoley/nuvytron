export const site = {
  name: "Nuvytron",
  domain: "nuvytron.com",
  url: "https://nuvytron.com",
  description:
    "Nuvytron builds custom apps, conversion-focused websites, performance marketing systems, and AI automation for startups, D2C brands, and growth teams.",
  email: "support@brainovatech.in",
  phone: "+91 93819 72361",
  phoneHref: "tel:+919381972361",
  location: "Hyderabad, India",
  whatsapp: `https://wa.me/919381972361?text=${encodeURIComponent("Hi Nuvytron, I'd like to talk about a project.")}`,
} as const;

/** Content files hold {{brand}} and {{domain}} so a rename only touches this file. */
export function fill(text: string) {
  return text.replaceAll("{{brand}}", site.name).replaceAll("{{domain}}", site.domain);
}

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
