import type { Metadata } from "next";
import { Eyebrow, PageHero } from "@/components/site/blocks";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `What ${site.name} collects through this website, why it is used, and how to have it removed.`,
};

const sections = [
  {
    title: "Information we collect",
    items: [
      "Contact form details: name, email, phone number, the plan or service you selected, and your message.",
      "Checklist request details: name, work email, and website address if you give one.",
      "Standard server logs kept by our hosting provider, such as IP address and requested page.",
    ],
  },
  {
    title: "Cookies and local storage",
    items: [
      "This site does not set analytics, advertising, or chat cookies.",
      "If you switch between dark and light mode, that choice is saved in your browser only.",
    ],
  },
  {
    title: "How we use information",
    items: [
      "To respond to enquiries, provide requested resources, and manage client communication.",
      "To send relevant follow-up messages only when you submit a form or request a resource.",
      "To protect the website, diagnose technical issues, and maintain reliable services.",
    ],
  },
  {
    title: "Third-party services",
    items: [
      "Netlify hosts this website.",
      "Neon stores form submissions in a managed Postgres database.",
      "WhatsApp is offered as a contact link only. No chat widget or tracker is loaded on this site.",
    ],
  },
  {
    title: "Your choices and rights",
    items: [
      "You can ask us to access, correct, or delete personal information submitted through this website, subject to any legal or security retention requirements.",
      "We do not sell visitor information. We share data with service providers only when needed to run the website, process submitted forms, provide support, or comply with law.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow={<Eyebrow>Last updated 28 December 2026</Eyebrow>}
        title="Privacy policy"
        lead={`What ${site.name} collects through this website, why it is used, and how you can have it removed.`}
      />
      <div className="shell">
        {sections.map((s) => (
          <section key={s.title} className="grid gap-4 border-b py-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <h2 className="text-heading text-2xl font-bold tracking-tight">{s.title}</h2>
            <ul className="text-muted-foreground flex max-w-[68ch] list-disc flex-col gap-3 pl-5 leading-relaxed">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </section>
        ))}
        <p className="text-muted-foreground py-10">
          For privacy questions or data requests, email{" "}
          <a href={`mailto:${site.email}`} className="text-blue font-semibold underline">
            {site.email}
          </a>
          .
        </p>
      </div>
    </>
  );
}
