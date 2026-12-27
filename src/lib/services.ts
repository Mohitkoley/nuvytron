import raw from "@/content/services.json";

export type Service = {
  slug: string;
  group: string;
  title: string;
  label: string;
  summary: string;
  includes: string[];
  benefits: { title: string; body: string }[];
};

export type ServiceGroup = {
  id: string;
  name: string;
  blurb: string;
  tint: "blue" | "pink";
  services: Service[];
};

export const services = raw as Service[];

const groupMeta: { source: string; id: string; name: string; blurb: string }[] = [
  { source: "IT Strategy & Growth", id: "growth", name: "Growth", blurb: "Search, social, content, email, and paid ads" },
  { source: "Web & Mobile Development", id: "web", name: "Web", blurb: "SPAs, PWAs, custom CMS, and ERP integration" },
  { source: "Application Development", id: "apps", name: "Apps", blurb: "Web, iOS, and Android products, design to support" },
  { source: "AI Automation", id: "ai", name: "AI Automation", blurb: "Chatbots, CRM, sales, and support workflows" },
  { source: "Ecommerce", id: "ecommerce", name: "Ecommerce", blurb: "Shopify, Amazon, Walmart, Etsy, and eBay" },
  { source: "Ebook Services", id: "books", name: "Ebooks", blurb: "Writing, editing, covers, audio, and publishing" },
  { source: "Infrastructure & Data", id: "infrastructure", name: "Infrastructure", blurb: "Cloud, cybersecurity, and data analytics" },
];

export const serviceGroups: ServiceGroup[] = groupMeta.map((g, i) => ({
  id: g.id,
  name: g.name,
  blurb: g.blurb,
  tint: i % 2 === 0 ? "blue" : "pink",
  services: services.filter((s) => s.group === g.source),
}));

/** Two-line labels for the service map: a short name and what it covers. */
export const shortLabels: Record<string, [string, string]> = {
  seo: ["SEO", "Organic search"],
  "social-media-marketing": ["Social Media", "Audience & ads"],
  "content-marketing": ["Content", "Strategy & writing"],
  "email-marketing": ["Email", "Campaigns & flows"],
  ppc: ["Pay Per Click", "Google & Meta ads"],
  "ecommerce-erp-integration": ["ERP Integration", "Store to back office"],
  "pwa-development": ["PWA", "Progressive web apps"],
  "mpa-development": ["MPA", "Multi-page apps"],
  "cms-development": ["Custom CMS", "Content management"],
  "spa-development": ["SPA", "Single-page apps"],
  "web-app-development": ["Web Apps", "Custom platforms"],
  "uiux-design-apps": ["UI/UX Design", "Research & prototypes"],
  "app-development": ["Mobile Apps", "iOS & Android"],
  "ecommerce-app-development": ["Commerce Apps", "Mobile storefronts"],
  "app-maintenance-support": ["App Support", "Updates & fixes"],
  publishing: ["Publishing", "Print & digital"],
  ghostwriting: ["Ghostwriting", "Your book, written"],
  "book-marketing": ["Book Marketing", "Launch & reach"],
  "cover-designing": ["Cover Design", "Front, spine, back"],
  "audio-book": ["Audiobooks", "Narration to release"],
  "book-editing": ["Book Editing", "Structure to proof"],
  amazon: ["Amazon", "Marketplace"],
  ebay: ["eBay", "Marketplace"],
  etsy: ["Etsy", "Marketplace"],
  shopify: ["Shopify", "Storefronts"],
  walmart: ["Walmart", "Marketplace"],
  "ai-chatbot": ["Chatbots", "Conversations"],
  "ai-lead-generation": ["Lead Workflows", "Capture & qualify"],
  "ai-email-automation": ["Email Workflows", "Automated sends"],
  "ai-crm-automation": ["CRM", "Pipeline upkeep"],
  "ai-sales-funnel": ["Sales Process", "Funnel automation"],
  "ai-social-media": ["Social Media", "Scheduled content"],
  "ai-customer-support": ["Support", "Tickets & answers"],
  development: ["Engineering", "Web & mobile"],
  "cloud-solutions": ["Cloud", "Migrate & manage"],
  cybersecurity: ["Cybersecurity", "Protect & monitor"],
  "data-analytics": ["Data Analytics", "Dashboards & models"],
};

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getGroupOf = (service: Service) =>
  serviceGroups.find((g) => g.services.some((s) => s.slug === service.slug))!;
