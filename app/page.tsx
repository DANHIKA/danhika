"use client"

import Hero from "@/components/sections/hero-v2";
import Link from "next/link";
import ElasticLine from "@/components/fancy/physics/elastic-line";
import { TiltCard } from "@/components/ui/tilt-card";
import { RollingCounter } from "@/components/ui/rolling-counter";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";

const PlusIcon = ({ className, ...rest }: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={24} height={24} strokeWidth="1" stroke="currentColor" aria-hidden="true" {...rest} className={`absolute size-6 text-black dark:text-white ${className ?? ""}`}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
  </svg>
);

const VDivider = () => (
  <div className="absolute inset-y-0 -right-0.5 hidden w-1 sm:block overflow-visible border-0 bg-transparent outline-none pointer-events-none" aria-hidden style={{ border: "none", boxShadow: "none" }}>
    <ElasticLine isVertical strokeWidth={1} className="text-border" />
  </div>
);

const HDivider = () => (
  <div className="relative h-px w-full overflow-visible pointer-events-none" aria-hidden>
    <ElasticLine strokeWidth={1} className="text-border" />
  </div>
);

const companies = [
  "NICO Technologies",
  "Ministry of Energy",
  "Niveosystems",
  "Codetechmw",
];

const steps = ["Brief", "Contract", "Build", "Deliver"];

const stats = [
  { label: "Years building", value: 4 },
  { label: "Projects shipped", value: 20 },
  { label: "Happy clients", value: 15 },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="py-12 md:py-16 w-screen -mx-[calc((100vw-100%)/2)] relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border border-border/60 bg-background/60 relative">
            <PlusIcon className="absolute -top-5 -left-5 h-10 w-10 z-10 hidden sm:block" />
            <PlusIcon className="absolute -bottom-5 -right-5 h-10 w-10 z-10 hidden sm:block" />

            {/* Row 1: About + Services */}
            <div className="relative sm:grid sm:grid-cols-5">
              <div className="relative sm:col-span-3 -mr-0.5">
                <VDivider />
                <TiltCard className="h-full">
                  <Link href="/about" className="group relative flex flex-col p-6 md:p-8 hover:bg-muted/30 transition-colors min-h-64">
                    <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-30" />
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">About</p>
                    <h2 className="mt-3 text-2xl font-normal tracking-tight leading-snug text-primary max-w-sm">
                      Business Applications & Full Stack Developer
                    </h2>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-sm">
                      Based in Malawi. Building enterprise systems, platforms, and client products across Africa and Europe.
                    </p>
                    <div className="mt-auto pt-6 flex gap-6">
                      {stats.map((s) => (
                        <div key={s.label}>
                          <p className="text-2xl font-semibold tracking-tight text-primary">
                            <RollingCounter value={s.value} suffix="+" />
                          </p>
                          <p className="text-xs text-muted-foreground">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  </Link>
                </TiltCard>
              </div>

              <div className="sm:col-span-2">
                <TiltCard className="h-full">
                  <Link href="/services" className="group relative flex flex-col p-6 md:p-8 hover:bg-muted/30 transition-colors h-full min-h-64 bg-primary/5">
                    <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-30" />
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Services</p>
                    <h2 className="mt-3 text-2xl font-normal tracking-tight leading-snug text-primary">Work with me</h2>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      Software development and Power Platform. Fixed-price, deposit to start.
                    </p>
                    <p className="mt-auto pt-6 text-sm text-muted-foreground">From <span className="text-primary font-medium">$300</span></p>
                  </Link>
                </TiltCard>
              </div>
            </div>

            <HDivider />

            {/* Row 2: Experience + Projects + Skills */}
            <div className="relative sm:grid sm:grid-cols-3">
              <div className="relative -mr-0.5">
                <VDivider />
                <TiltCard className="h-full">
                  <Link href="/experience" className="group relative flex flex-col p-6 md:p-8 hover:bg-muted/30 transition-colors min-h-60">
                    <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-30" />
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Experience</p>
                    <h2 className="mt-3 text-xl font-normal tracking-tight text-primary">Where I've worked</h2>
                    <ul className="mt-4 space-y-1.5">
                      {companies.map((c) => (
                        <li key={c} className="text-sm text-muted-foreground">{c}</li>
                      ))}
                    </ul>
                  </Link>
                </TiltCard>
              </div>

              <div className="relative -mr-0.5">
                <VDivider />
                <TiltCard className="h-full">
                  <Link href="/projects" className="group relative flex flex-col p-6 md:p-8 hover:bg-muted/30 transition-colors min-h-60">
                    <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-30" />
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Projects</p>
                    <h2 className="mt-3 text-xl font-normal tracking-tight text-primary">What I've built</h2>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      E-commerce, job boards, healthcare platforms, tourism apps. Across Malawi and beyond.
                    </p>
                  </Link>
                </TiltCard>
              </div>

              <TiltCard className="h-full">
                <Link href="/skills" className="group relative flex flex-col p-6 md:p-8 hover:bg-muted/30 transition-colors min-h-60">
                  <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-30" />
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Skills</p>
                  <h2 className="mt-3 text-xl font-normal tracking-tight text-primary">How I build</h2>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    React, Next.js, TypeScript, C#, .NET, Power Platform, SQL. From front to back.
                  </p>
                </Link>
              </TiltCard>
            </div>

            <HDivider />

            {/* Row 3: Process + Partners + Contact */}
            <div className="relative sm:grid sm:grid-cols-3">
              <div className="relative -mr-0.5">
                <VDivider />
                <TiltCard className="h-full">
                  <Link href="/process" className="group relative flex flex-col p-6 md:p-8 hover:bg-muted/30 transition-colors">
                    <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-30" />
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Process</p>
                    <h2 className="mt-3 text-xl font-normal tracking-tight text-primary">How it works</h2>
                    <div className="mt-4 flex items-center gap-2 flex-wrap">
                      {steps.map((s, i) => (
                        <React.Fragment key={s}>
                          <span className="text-sm text-muted-foreground">{s}</span>
                          {i < steps.length - 1 && <span className="text-border">{"→"}</span>}
                        </React.Fragment>
                      ))}
                    </div>
                  </Link>
                </TiltCard>
              </div>

              <div className="relative -mr-0.5">
                <VDivider />
                <TiltCard className="h-full">
                  <Link href="/partners" className="group relative flex flex-col p-6 md:p-8 hover:bg-muted/30 transition-colors">
                    <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-30" />
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Partners</p>
                    <h2 className="mt-3 text-xl font-normal tracking-tight text-primary">Refer & earn 15%</h2>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                      Bring me a client or white-label my work. Commission on deposit and final payment.
                    </p>
                  </Link>
                </TiltCard>
              </div>

              <TiltCard className="h-full">
                <div className="relative flex flex-col p-6 md:p-8 min-h-60">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
                  <h2 className="mt-3 text-xl font-normal tracking-tight text-primary">Get in touch</h2>
                  <span className="mt-2 inline-flex w-fit items-center rounded-full border border-border px-2.5 py-0.5 text-xs text-muted-foreground">
                    Coming soon
                  </span>
                </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
