import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Eyebrow } from "@/components/site/blocks";
import { LeadForm } from "@/components/site/lead-form";
import { planNames } from "@/content/home";
import { getService, serviceGroups } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 30-minute strategy call or send us a message. We reply within 24 hours.",
};

const plans = planNames.map((n) => `${n} plan`);
const interests = [
  { label: "Plans", options: plans },
  ...serviceGroups.map((g) => ({ label: g.name, options: g.services.map((s) => s.label) })),
];

const channels = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Start a chat", href: site.whatsapp },
];

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { plan, service } = await searchParams;
  const requested =
    typeof plan === "string" ? `${plan} plan` : typeof service === "string" ? (getService(service)?.label ?? "") : "";
  const defaultInterest = interests.some((g) => g.options.includes(requested)) ? requested : "";

  return (
    <section className="glow-tr">
      <div className="shell grid items-start gap-12 py-[clamp(56px,6.7vw,96px)] lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-5">
          <Eyebrow>Contact us</Eyebrow>
          <h1 className="h1">
            Tell us what&apos;s slowing you down. <span className="grad">We&apos;ll show you the fix.</span>
          </h1>
          <p className="lead">
            Book a free 30-minute strategy call or send a message. We get back to you within 24 hours. No pitch. No
            pressure. Just clarity.
          </p>
          <ul className="mt-3 grid gap-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("https") ? "_blank" : undefined}
                  rel={c.href.startsWith("https") ? "noopener noreferrer" : undefined}
                  className="panel flex items-center gap-4 p-5"
                >
                  <c.icon aria-hidden className="text-blue size-5" />
                  <span>
                    <span className="text-dim block text-[13px]">{c.label}</span>
                    <span className="block font-semibold break-all">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="panel flex items-center gap-4 p-5">
              <MapPin aria-hidden className="text-blue size-5" />
              <span>
                <span className="text-dim block text-[13px]">Office</span>
                <span className="block font-semibold">{site.location}</span>
              </span>
            </li>
          </ul>
        </div>
        <div className="panel p-6 sm:p-9">
          <h2 className="text-heading mb-6 text-2xl font-bold tracking-tight">Send us a message</h2>
          <LeadForm key={defaultInterest} kind="contact" interests={interests} defaultInterest={defaultInterest} />
        </div>
      </div>
    </section>
  );
}
