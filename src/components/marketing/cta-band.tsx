import Link from "next/link";
import type { ReactNode } from "react";
import { EarlyAccessButton } from "@/components/leads/early-access-button";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { Container } from "./layout";

/** Closing call to action used at the bottom of marketing pages. */
export function CtaBand({
  title = "Which action should your agent ask you about?",
  description,
  source,
}: {
  title?: ReactNode;
  description?: ReactNode;
  /** Recorded with early-access requests started here. */
  source: string;
}) {
  return (
    <section className="relative overflow-hidden border-t border-line field-desk">
      <Container className="relative py-24 text-center md:py-32">
        <p className="mb-5 font-mono text-xs tracking-[0.12em] text-accent-text uppercase">
          Private early access
        </p>
        <h2 className="reveal mx-auto max-w-3xl font-editorial text-5xl leading-[1.04] tracking-[-0.045em] md:text-6xl">
          {title}
        </h2>
        <p className="reveal mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
          {description ??
            `Tell the ${site.product.name} team what you’re building, which tools your agent needs, and where a person should make the call.`}
        </p>
        <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-3">
          <EarlyAccessButton source={source} size="lg" />
          <Button asChild variant="secondary" size="lg">
            <Link href="/contact">Talk to the team</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
