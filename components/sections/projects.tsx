"use client";

import { motion, AnimatePresence } from "framer-motion";
import RubberSegment from "@/components/RubberSegment";
import { Plus } from "lucide-react";
import { useState } from "react";

interface Site {
  name: string;
  url?: string;
  internal: boolean;
  tech: string;
  previewSrc?: string;
}

// Cycle of tile widths so the row reads with the same varied rhythm as a
// gallery wall, instead of a uniform grid.
const TILE_WIDTHS = [
  "w-[78vw] sm:w-[380px] lg:w-[440px]",
  "w-[70vw] sm:w-[320px] lg:w-[360px]",
  "w-[85vw] sm:w-[460px] lg:w-[520px]",
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);

  const sites: Site[] = [
    {
      name: "Nordin",
      url: "https://nordin.mw/",
      internal: false,
      tech: "React, Next.js, Tailwind CSS",
      previewSrc: "/projects/nordin.png"
    },
    {
      name: "School Management System",
      url: "https://edunest-bay.vercel.app/",
      internal: false,
      tech: "Umbraco, C#, SQL Server",
      previewSrc: "/projects/edunest.png"
    },
    {
      name: "Owl Planet Shop",
      url: "https://www.owlplanetshop.com/",
      internal: false,
      tech: "Shopify, JavaScript, PayPal, PayChangu",
      previewSrc: "/projects/shop.png"
    },
    {
      name: "MarketWeb MW",
      url: "https://www.marketwebmw.com",
      internal: false,
      tech: "WordPress, PHP, MySQL",
      previewSrc: "/projects/marketweb.png"
    },
    {
      name: "MalawiNest",
      url: "https://malawinest.com/home",
      internal: false,
      tech: "React, Node.js, MongoDB",
      previewSrc: "/projects/malawinest.png"
    },
    {
      name: "Safe Home",
      url: "/case-studies/safe-home",
      internal: true,
      tech: "Figma, React, TypeScript",
      previewSrc: "/projects/Safe%20Home/wireframes/Home.png"
    },

    // Niveosystems — no public link yet
    {
      name: "Flexxio",
      internal: false,
      tech: "Niveosystems, React, Node.js",
    },
    {
      name: "NiveoCare",
      internal: false,
      tech: "Niveosystems, React, Node.js",
    },
    {
      name: "Art de Pasco",
      internal: false,
      tech: "Niveosystems, React, Node.js",
    },

    // Codetechmw — no public link yet
    {
      name: "SmartDrive Car Hire",
      internal: false,
      tech: "Codetechmw",
    },
    {
      name: "Excellence Jobs MW",
      internal: false,
      tech: "Codetechmw",
    },

    // NICO Technologies — internal / enterprise case studies, no public link
    {
      name: "Pesticides Control Board Licensing System",
      internal: true,
      tech: "NICO Technologies",
    },
    {
      name: "MERA Central Back Office Portal",
      internal: true,
      tech: "NICO Technologies",
    },
    {
      name: "ESCOM New Connection Application",
      internal: true,
      tech: "NICO Technologies",
    },
    {
      name: "Rate My Service",
      internal: true,
      tech: "NICO Technologies, Power App",
    },
    {
      name: "EXCO Plus",
      internal: true,
      tech: "NICO Technologies",
    },
    {
      name: "PA Ground",
      internal: true,
      tech: "NICO Technologies",
    },
    {
      name: "Claimly",
      internal: true,
      tech: "NICO Insurance Zambia",
    },
  ];

  const filteredSites = sites.filter(site => {
    if (filter === "all") return true;
    if (filter === "web") return !site.internal;
    if (filter === "case") return site.internal;
    return true;
  });

  return (
    <section id="projects" className="relative w-full py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro: collapsible "+" line, then a bold editorial statement */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          aria-expanded={expanded}
        >
          <Plus
            className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-45" : ""}`}
          />
          (About my approach & examples)
        </button>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-snug text-primary"
        >
          Software that helps businesses move faster and earn customer trust.
        </motion.h2>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="max-w-3xl mt-4 text-muted-foreground">
                From enterprise licensing systems and Power Platform automation to
                e-commerce storefronts and mobile-first web apps — the projects
                below span regulators, insurers, and everyday businesses.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex justify-start">
          <RubberSegment
            items={[
              { value: "all", label: "All Projects" },
              { value: "web", label: "Web Projects" },
              { value: "case", label: "Case Studies" },
            ]}
            value={filter}
            onChange={setFilter}
            trackColor="var(--muted)"
            thumbColor="var(--primary)"
            textColor="var(--muted-foreground)"
            activeTextColor="var(--primary-foreground)"
            aria-label="Filter projects"
          />
        </div>
      </div>

      {/* Horizontal gallery of large, edge-to-edge tiles */}
      <div className="mt-10 w-full overflow-x-auto pb-4 [scrollbar-width:thin]">
        <div className="flex gap-4 px-4 sm:px-6 lg:px-8 w-max">
          {filteredSites.map((site, index) => {
            const widthClass = TILE_WIDTHS[index % TILE_WIDTHS.length];
            const tile = (
              <div className={`relative h-[420px] flex-shrink-0 overflow-hidden bg-muted ${widthClass}`}>
                {site.previewSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={site.previewSrc}
                    alt={site.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted to-muted/50 p-8">
                    <span className="text-center text-2xl md:text-3xl font-bold text-muted-foreground/50 leading-snug">
                      {site.name}
                    </span>
                  </div>
                )}
                {site.internal && (
                  <span className="absolute top-3 left-3 px-2 py-1 bg-background/90 text-foreground text-[10px] font-medium uppercase tracking-wide rounded-full">
                    Case Study
                  </span>
                )}
              </div>
            );

            const caption = (
              <div className={`mt-3 ${widthClass}`}>
                <p className="relative inline-block font-semibold text-foreground after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary after:transition-all after:duration-300 after:ease-in-out group-hover:after:w-full">
                  {site.name}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {site.tech.split(", ").map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-muted text-muted-foreground rounded-full text-[11px] font-medium border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );

            return (
              <motion.div
                key={site.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 200px 0px 0px" }}
                transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
                className="group flex-shrink-0"
              >
                {site.url ? (
                  <a
                    href={site.url}
                    target={site.internal ? "_self" : "_blank"}
                    rel={site.internal ? undefined : "noopener noreferrer"}
                  >
                    {tile}
                    {caption}
                  </a>
                ) : (
                  <>
                    {tile}
                    {caption}
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
