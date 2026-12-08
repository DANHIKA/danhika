"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const badges = [
  {
    name: "Gen AI Professional",
    imageUrl: "/badges/ai_professional.png",
    credentialUrl: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=01F3A74F9403364090B31985DBCC7FF626F5E266FFE271BE00FFF6DF788BB877",
    className: "left-[1%] top-[12%] lg:left-[4%]",
    size: 170,
    duration: 5,
    delay: 0,
  },
  {
    name: "AI Foundations",
    imageUrl: "/badges/ai_foundations.png",
    credentialUrl: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=81C5B4784BF10D217774389C383C65756FB1D8D5C83815F596E8E45FCF9CE318",
    className: "left-[3%] bottom-[8%] lg:left-[7%]",
    size: 150,
    duration: 6,
    delay: 0.8,
  },
  {
    name: "Data Foundations",
    imageUrl: "/badges/data_foundations.png",
    credentialUrl: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=606F5A0D426E4D2A69B83416999081A135025FAC733E9FA8ECB3B19752999CF9",
    className: "right-[1%] top-[15%] lg:right-[4%]",
    size: 165,
    duration: 5.5,
    delay: 0.4,
  },
  {
    name: "OCI Foundations",
    imageUrl: "/badges/oci_foundations.png",
    credentialUrl: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=606F5A0D426E4D2A69B83416999081A135025FAC733E9FA8ECB3B19752999CF9",
    className: "right-[3%] bottom-[10%] lg:right-[7%]",
    size: 140,
    duration: 6.5,
    delay: 1.2,
  },
];

// Simple, static hero — no scroll animation, no motion library on the copy.
// Swap the import in app/page.tsx back to "./hero" to restore the animated version.
export default function HeroV2() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Floating certification badges — Certifications section is hidden, so these live here instead */}
      {badges.map((badge) => (
        <motion.a
          key={badge.name}
          href={badge.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={badge.name}
          title={badge.name}
          className={`absolute hidden md:block drop-shadow-lg ${badge.className}`}
          animate={{ y: [0, -16, 0] }}
          transition={{ duration: badge.duration, delay: badge.delay, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.08 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={badge.imageUrl}
            alt={badge.name}
            width={badge.size}
            height={badge.size}
            className="object-contain"
          />
        </motion.a>
      ))}

      <div className="container relative mx-auto max-w-5xl px-4 md:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <h1 className="max-w-4xl text-4xl font-normal leading-tight tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Business Applications Developer &amp; Full Stack Developer
          </h1>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Button size="lg" asChild className="rounded-full px-8">
              <Link href="/services">Hire Me</Link>
            </Button>
            <Button size="lg" asChild className="rounded-full px-8">
              <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                My Resume
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="rounded-full px-8">
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
