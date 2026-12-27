"use client";

import { CheckCircle2, Download, Loader2 } from "lucide-react";
import { type FormEvent, type ReactNode, useRef, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { FieldErrors } from "@/lib/leads";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const CHECKLIST = "/downloads/website-audit-checklist.pdf";
const controlClass = "bg-background/60 dark:bg-background/60 h-12 rounded-xl px-3.5 text-base md:text-base";

type Status = { state: "idle" | "sending" | "done" } | { state: "failed"; message: string; offerContact: boolean };

function Field({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  children: (props: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
}) {
  const errorId = `${name}-error`;
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={name} className="text-sm font-semibold">
        {label}
      </Label>
      {children({ id: name, name, ...(error && { "aria-invalid": true as const, "aria-describedby": errorId }) })}
      {error && (
        <p id={errorId} className="text-destructive text-sm">
          {error}
        </p>
      )}
    </div>
  );
}

export function LeadForm({
  kind,
  interests = [],
  defaultInterest = "",
}: {
  kind: "contact" | "audit";
  interests?: { label: string; options: string[] }[];
  defaultInterest?: string;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [errors, setErrors] = useState<FieldErrors>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus({ state: "sending" });
    setErrors({});
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, kind }),
      });
      if (res.ok) return setStatus({ state: "done" });
      const body = await res.json().catch(() => ({}));
      setErrors(body.fields ?? {});
      setStatus({
        state: "failed",
        message: body.error ?? "Something went wrong.",
        offerContact: res.status >= 500,
      });
      const first = Object.keys(body.fields ?? {})[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } catch {
      setStatus({ state: "failed", message: "We couldn't reach the server.", offerContact: true });
    }
  }

  if (status.state === "done") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <CheckCircle2 className="text-success size-10" />
        <h3 className="text-heading text-2xl font-bold tracking-tight">
          {kind === "contact" ? "Message sent." : "Your checklist is ready."}
        </h3>
        <p className="text-muted-foreground">
          {kind === "contact"
            ? "Thanks for getting in touch. We'll get back to you within 24 hours."
            : "Work through it page by page, and get in touch if you'd like us to run the audit with you."}
        </p>
        {kind === "audit" && (
          <a href={CHECKLIST} download className={buttonVariants({ size: "cta" })}>
            <Download /> Download the PDF
          </a>
        )}
      </div>
    );
  }

  const sending = status.state === "sending";
  return (
    <form ref={formRef} onSubmit={submit} noValidate className="flex flex-col gap-5">
      <Field name="name" label="Your name" error={errors.name}>
        {(p) => <Input {...p} autoComplete="name" required className={controlClass} />}
      </Field>
      <Field name="email" label="Work email" error={errors.email}>
        {(p) => (
          <Input {...p} type="email" autoComplete="email" required placeholder="you@company.com" className={controlClass} />
        )}
      </Field>
      {kind === "audit" ? (
        <Field name="website" label="Website (optional)" error={errors.website}>
          {(p) => (
            <Input {...p} inputMode="url" autoComplete="url" placeholder="yourcompany.com" className={controlClass} />
          )}
        </Field>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="phone" label="Phone (optional)" error={errors.phone}>
              {(p) => <Input {...p} type="tel" autoComplete="tel" className={controlClass} />}
            </Field>
            <Field name="interest" label="I'm interested in" error={errors.interest}>
              {(p) => (
                <select
                  {...p}
                  defaultValue={defaultInterest}
                  className={cn(controlClass, "border-input [&_option]:bg-card [&_optgroup]:bg-card w-full border")}
                >
                  <option value="">Not sure yet</option>
                  {interests.map((g) => (
                    <optgroup key={g.label} label={g.label}>
                      {g.options.map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              )}
            </Field>
          </div>
          <Field name="message" label="What do you want to build or fix?" error={errors.message}>
            {(p) => <Textarea {...p} required rows={5} className={cn(controlClass, "h-auto min-h-32 py-3")} />}
          </Field>
        </>
      )}
      <div className="sr-only" aria-hidden>
        <label>
          Leave this empty
          <input name="nickname" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {status.state === "failed" && (
        <p role="alert" className="border-destructive/40 bg-destructive/10 rounded-xl border px-4 py-3 text-sm">
          {status.message}
          {status.offerContact && (
            <>
              {" "}
              Please email{" "}
              <a className="font-semibold underline" href={`mailto:${site.email}`}>
                {site.email}
              </a>{" "}
              or{" "}
              <a className="font-semibold underline" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                message us on WhatsApp
              </a>
              {kind === "audit" && (
                <>
                  . You can still{" "}
                  <a className="font-semibold underline" href={CHECKLIST} download>
                    download the checklist
                  </a>
                </>
              )}
              .
            </>
          )}
        </p>
      )}
      <Button type="submit" size="cta" disabled={sending} className="w-full">
        {sending && <Loader2 className="animate-spin" />}
        {kind === "contact" ? (sending ? "Sending" : "Send message") : sending ? "Preparing" : "Get the free checklist"}
      </Button>
      <p className="text-dim text-[13px]">
        {kind === "contact"
          ? "We only use your details to reply to this request."
          : `By requesting it you agree to receive occasional emails from ${site.name}. Unsubscribe anytime.`}
      </p>
    </form>
  );
}
