"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <section className="shell flex min-h-[70svh] flex-col items-center justify-center gap-5 text-center">
      <h1 className="h1">This page didn&apos;t load.</h1>
      <p className="lead">Something failed on our side. Trying again usually fixes it.</p>
      <Button size="cta" onClick={() => retry()}>
        Try again
      </Button>
    </section>
  );
}
