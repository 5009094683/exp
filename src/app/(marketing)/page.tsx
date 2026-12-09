import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { EarlyAccessButton } from "@/components/leads/early-access-button";
import { CtaBand } from "@/components/marketing/cta-band";
import { FaqSection, type FaqItem } from "@/components/marketing/faq";
import {
  CustomersStrip,
  FleetSection,
  HowItWorksSection,
  PlatformSection,
  PricingTeaser,
  ProblemSection,
  ProofSection,
  SecuritySection,
  SolutionsSection,
} from "@/components/marketing/home/sections";
import { Container, Eyebrow } from "@/components/marketing/layout";
import { IncidentReport } from "@/components/marketing/visuals/incident-report";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { showcaseRun } from "@/demo/runs";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  description: site.product.description,
  path: "/",
});

const faq: FaqItem[] = [
  {
    question: `What is ${site.product.name}?`,
    answer: `${site.product.name} is infrastructure for running autonomous AI agents in production: an orchestration engine, a memory layer, an MCP gateway, a policy engine, an audit log and sandboxed execution, behind one console and API.`,
  },
  {
    question: "Is it available today?",
    answer: `${site.product.name} is in private early access. Teams in the program get their own workspace and work directly with our engineers. The console on this site is a demo that runs on sample data.`,
  },
  {
    question: "Which models and tools does it work with?",
    answer:
      "The platform is model-agnostic: connect the model providers you already use, or a self-hosted endpoint. Agents can call any tool that is exposed through a Model Context Protocol (MCP) server, including servers you run inside your own network.",
  },
  {
    question: "How do you stop an agent from doing something it shouldn't?",
    answer:
      "Every tool call, memory access and model request is checked against policy before it runs. High-risk actions can require approval from a named person or group, and any code an agent writes runs in an isolated sandbox with no credentials and a restricted network.",
  },
  {
    question: "Can we run it in our own cloud?",
    answer:
      "Deployment in your own cloud account or data center is part of the Enterprise plan. Tell us about your requirements when you request access and we'll confirm what is supported today.",
  },
  {
    question: "How is it priced?",
    answer:
      "The planned pricing is per agent per month, with executions included and metered usage beyond that. The pricing page has the proposed rates and an estimator.",
  },
];

function Hero() {
  return (
    <section aria-labelledby="field-guide-title" className="relative overflow-hidden field-desk">
      <Container className="relative">
        <div className="flex items-center justify-between gap-4 border-b border-line-strong py-4 font-mono text-[10px] tracking-[0.13em] text-fg-muted uppercase">
          <span className="inline-flex items-center gap-2">
            <span className="registration-mark" aria-hidden="true" /> Operations field guide
          </span>
          <span>Edition 01</span>
        </div>
        <div className="grid items-center gap-10 py-10 md:py-14 lg:grid-cols-[1.12fr_1fr] lg:gap-16 lg:py-16">
          <div className="min-w-0 animate-fade-up">
            <Eyebrow>{site.product.name} / Private early access</Eyebrow>
            <h1
              id="field-guide-title"
              className="mt-6 max-w-[13ch] text-[clamp(2.85rem,5.2vw,4.7rem)] leading-[0.99] font-medium tracking-[-0.06em]"
            >
              An agent can propose a rollback.{" "}
              <em className="block font-editorial font-normal tracking-[-0.055em] text-accent-text">
                You decide if it runs.
              </em>
            </h1>
            <p className="mt-6 max-w-[45ch] text-base leading-relaxed text-fg-muted md:text-lg">
              {site.product.name} gives teams a record of what their AI agents do. Follow a sample
              incident from the first alert to the engineer’s approval and the final recovery check.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href={`/console/runs/${showcaseRun.id}`}>
                  Inspect the demo trace
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <EarlyAccessButton source="hero" variant="outline" size="lg" />
            </div>
          </div>
          <div className="min-w-0 animate-fade-up anim-delay-150">
            <IncidentReport />
          </div>
        </div>
        <nav
          aria-label="Field guide index"
          className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-strong py-5 text-sm"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.13em] text-fg-subtle uppercase">
            <ArrowDownRight className="size-3.5" aria-hidden="true" /> Field index
          </span>
          {(
            [
              ["Platform", "/platform"],
              ["Security roadmap", "/security"],
              ["Company", "/company"],
              ["Contact", "/contact"],
            ] as const
          ).map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="group inline-flex items-center gap-1 text-fg-muted hover:text-fg"
            >
              {label}
              <ArrowUpRight
                className="size-3 text-accent-text transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </nav>
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <CustomersStrip />
      <ProblemSection />
      <PlatformSection />
      <HowItWorksSection />
      <FleetSection />
      <SolutionsSection />
      <SecuritySection />
      <ProofSection />
      <PricingTeaser />
      <FaqSection
        items={faq}
        description="Short answers to what teams ask first. For anything else, get in touch."
      />
      <CtaBand source="home-cta" />
    </>
  );
}
