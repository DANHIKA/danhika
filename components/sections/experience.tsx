"use client";

import { MetroMapGallery } from "@/components/metromapgallery";
import type { MetroLine, MetroStation } from "@/components/metromapgallery";

function placeholderSvg(label: string, bg: string, fg: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280"><rect width="400" height="280" fill="${bg}"/><text x="200" y="140" text-anchor="middle" dominant-baseline="central" fill="${fg}" font-size="28" font-family="system-ui,sans-serif" font-weight="600">${label}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const LINES: MetroLine[] = [
  { name: "Enterprise", tone: 1 },
  { name: "Product", tone: 2 },
  { name: "Freelance", tone: 4 },
];

const STATIONS: MetroStation[] = [
  {
    id: "nico-technologies",
    line: 0,
    title: "NICO Technologies",
    label: "Intern",
    date: "Apr – Sept 2026",
    description:
      "Prototyped and shipped internal enterprise systems across regulators, insurers, and NICO's own business units — from licensing platforms to company-wide Power Apps.",
    image: "/logos/nico-technologies.png",
    order: 0,
  },
  {
    id: "ministry-of-energy",
    line: 0,
    title: "Ministry of Energy",
    label: "ICT Intern",
    date: "Mar – Sept 2024",
    description:
      "Kept day-to-day ICT operations running smoothly — tracking support tasks, maintaining office equipment, and helping staff resolve common software and hardware issues.",
    image: "/logos/ministry-of-energy.jpg",
    order: 1,
  },
  {
    id: "niveosystems",
    line: 1,
    title: "Niveosystems",
    label: "React Developer",
    date: "Jan 2026 – Present",
    description:
      "Building and redeveloping frontend applications for clients spanning Sweden and the DRC, from marketplace platforms to healthcare-facing websites.",
    image: placeholderSvg("Niveosystems", "#0f172a", "#94a3b8"),
  },
  {
    id: "codetechmw",
    line: 2,
    title: "Codetechmw",
    label: "Software Developer",
    date: "May 2023 – Present",
    description:
      "Full-stack development across e-commerce, mobility, tourism, and recruitment platforms — owning everything from database schema to deployed UI.",
    image: placeholderSvg("Codetechmw", "#1a0a2e", "#a78bfa"),
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto w-full max-w-7xl lg:border-x">
      <div className="mx-4 border-x px-4 pt-12 md:mx-0 md:border-x-0 md:px-0">
        <p className="text-sm text-muted-foreground uppercase tracking-[0.26em] font-medium">Professional journey</p>
        <h2 className="mt-2 text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-snug text-primary">
          Experience
        </h2>
      </div>
      <MetroMapGallery
        items={STATIONS}
        lines={LINES}
        autoplay
        interval={3000}
        hideLegend
        className="border-x md:border-x-0"
      />
    </section>
  );
}
