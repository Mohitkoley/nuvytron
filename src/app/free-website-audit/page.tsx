import type { Metadata } from "next";
import { AuditSection } from "@/components/site/audit-section";
import { CtaBand } from "@/components/site/blocks";

export const metadata: Metadata = {
  title: "Free Website Audit Checklist",
  description: "Find what is leaking leads from your website with the audit framework we use on every client site.",
};

export default function AuditPage() {
  return (
    <>
      <AuditSection headingLevel="h1" />
      <CtaBand
        title="Want us to run this audit"
        accent="on your site?"
        body="Book a free 30-minute strategy call. We'll walk through your specific issues and tell you exactly what to fix first."
      />
    </>
  );
}
