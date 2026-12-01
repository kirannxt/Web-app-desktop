"use client";

import * as React from "react";
import {
  Check,
  Code2,
  Copy,
  Layers3,
  LayoutGrid,
  Sparkles,
  Terminal,
} from "lucide-react";

const SETUP_PILLARS = [
  {
    title: "App Router Ready",
    description:
      "Structured with Next.js App Router and modular directories ready for future routes and features.",
    icon: LayoutGrid,
  },
  {
    title: "Strict TypeScript",
    description:
      "Configured with strict compiler checks to keep components and shared contracts predictable.",
    icon: Code2,
  },
  {
    title: "Cross-Platform Base",
    description:
      "Clean frontend boundary designed to support web first and desktop targets later without rewrites.",
    icon: Layers3,
  },
] as const;

export default function HomePage() {
  const [copied, setCopied] = React.useState(false);



  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="border-b border-border bg-surface/90 backdrop-blur-sm">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers3 className="size-4" aria-hidden="true" />
            </div>
            <span className="text-sm font-semibold tracking-tight">
              My Platform
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-emerald-500"
            />
            Initial Setup
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16">
        <section className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground shadow-xs">
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Next.js + TypeScript + Tailwind CSS
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Welcome to My Platform
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Your clean frontend workspace is initialized and ready. Start
            building your application shell, reusable UI primitives, and feature
            modules when you&apos;re ready.
          </p>

         
        </section>

        <section
          aria-label="Project setup highlights"
          className="mt-12 grid gap-4 sm:grid-cols-3"
        >
          {SETUP_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-xl border border-border bg-surface p-5 text-left shadow-xs"
              >
                <div className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface-muted text-primary">
                  <Icon className="size-4" aria-hidden="true" />
                </div>
                <h2 className="mt-3.5 text-sm font-semibold text-foreground">
                  {pillar.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </section>
      </main>

      <footer className="border-t border-border bg-surface/60">
        <div className="mx-auto flex h-12 w-full max-w-5xl items-center justify-between px-4 text-xs text-muted-foreground sm:px-6">
          <span>Edit src/app/page.tsx to customize this page</span>
          <span>UI Foundation</span>
        </div>
      </footer>
    </div>
  );
}
