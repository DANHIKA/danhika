"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useHeroNav } from "@/lib/hero-nav-context";

const PIN_VH = 200;
const SETTLE_THRESHOLD = 0.65;
const ROTATE_INTERVAL_MS = 4000;

// Placeholder scenery — swap for real portraits later. Wikimedia Commons, all
// freely licensed; keep the credit line in sync with whichever license applies.
const PHOTOS = [
  {
    src: "/blantyre-skyline.jpg",
    alt: "Blantyre, Malawi skyline at dusk (placeholder — swap for a portrait)",
    credit: "Blantyre skyline — Yankho2 / Wikimedia Commons (CC BY 3.0)",
  },
  {
    src: "/ndirande-view.jpg",
    alt: "View over Blantyre from Ndirande Mountain (placeholder — swap for a portrait)",
    credit: "View from Ndirande Mountain — Akerbeltz / Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    src: "/independence-arch.jpg",
    alt: "Independence Arch, Blantyre (placeholder — swap for a portrait)",
    credit: "Independence Arch, Blantyre — Michael Phoya / Wikimedia Commons (CC BY-SA 3.0)",
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const gapRef = useRef<HTMLSpanElement>(null);
  const { setNavRevealed } = useHeroNav();

  const [showContent, setShowContent] = useState(false);
  const [gapRect, setGapRect] = useState({ top: 0, left: 0, width: 120, height: 90 });
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });
  const [settled, setSettled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const measure = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
      if (gapRef.current) {
        const rect = gapRef.current.getBoundingClientRect();
        setGapRect({ top: rect.top, left: rect.left, width: rect.width, height: rect.height });
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [showContent]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Reveal the site nav, and start rotating the photo, only once it has settled inline.
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const isSettled = v >= SETTLE_THRESHOLD;
    setSettled((prev) => (prev === isSettled ? prev : isSettled));
    setNavRevealed(isSettled);
  });

  // "change" only fires on an actual transition, so sync the initial (usually 0) value too.
  useEffect(() => {
    setNavRevealed(scrollYProgress.get() >= SETTLE_THRESHOLD);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reset to the pin's release state on unmount (e.g. client-side navigation away).
  useEffect(() => () => setNavRevealed(true), [setNavRevealed]);

  useEffect(() => {
    if (!settled) {
      setActiveIndex(0);
      return;
    }
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % PHOTOS.length);
    }, ROTATE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [settled]);

  // Starts as a full-bleed, edge-to-edge photo…
  const startTop = 0;
  const startLeft = 0;
  const startWidth = viewport.width;
  const startHeight = viewport.height;

  // …and shrinks down into the gap reserved inside the heading text.
  const imgTop = useTransform(scrollYProgress, [0, SETTLE_THRESHOLD], [startTop, gapRect.top]);
  const imgLeft = useTransform(scrollYProgress, [0, SETTLE_THRESHOLD], [startLeft, gapRect.left]);
  const imgWidth = useTransform(scrollYProgress, [0, SETTLE_THRESHOLD], [startWidth, gapRect.width]);
  const imgHeight = useTransform(scrollYProgress, [0, SETTLE_THRESHOLD], [startHeight, gapRect.height]);
  const imgRadius = useTransform(scrollYProgress, [0, SETTLE_THRESHOLD], [0, 12]);

  const introOpacity = useTransform(scrollYProgress, [0.55, 0.85], [0, 1]);
  const introY = useTransform(scrollYProgress, [0.55, 0.85], [24, 0]);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const settledCreditOpacity = useTransform(scrollYProgress, [0.63, 0.7], [0, 1]);

  const active = PHOTOS[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative w-screen -mx-[calc((100vw-100%)/2)]"
      style={{ height: `${PIN_VH}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-background">
        {/* Photo — full-bleed at first, shrinks to sit inline in the name, then rotates */}
        <motion.div
          style={{
            position: "absolute",
            top: imgTop,
            left: imgLeft,
            width: imgWidth,
            height: imgHeight,
            borderRadius: imgRadius,
            opacity: showContent ? 1 : 0,
          }}
          className="z-10 overflow-hidden transition-opacity duration-1000 ease-out"
        >
          <AnimatePresence>
            <motion.div
              key={active.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                priority
                className="object-cover grayscale contrast-110"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Name + tagline, sitting behind the photo until it shrinks into place */}
        <div className="relative z-0 flex h-full w-full items-center justify-center px-4">
          <div className="flex flex-col items-center text-center gap-8">
            <h1 className="flex flex-wrap items-center justify-center gap-x-3 md:gap-x-5 text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight text-foreground leading-none">
              <span>Daniel</span>
              <span
                ref={gapRef}
                aria-hidden="true"
                className="inline-block"
                style={{ width: "1.5em", height: "1em" }}
              />
              <span>Ntandika</span>
            </h1>

            <motion.div
              style={{ opacity: introOpacity, y: introY }}
              className="flex flex-col items-center gap-8"
            >
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm md:text-base text-muted-foreground font-mono uppercase tracking-widest">
                <span>Business Applications Developer</span>
                <span className="hidden md:inline text-border">|</span>
                <span>Full Stack Developer</span>
              </div>

              <Button size="lg" asChild className="rounded-full px-8">
                <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  My Resume
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
        >
          <div className="animate-bounce">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 13L12 18L17 13M7 6L12 11L17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </motion.div>

        {/* Placeholder photo credit (full-bleed phase) — remove once swapped for a real portrait */}
        <motion.p
          style={{ opacity: hintOpacity }}
          className="absolute bottom-4 right-4 z-20 text-[11px] text-white/70"
        >
          {PHOTOS[0].credit}
        </motion.p>

        {/* Placeholder photo credit (settled/rotating phase) */}
        <motion.p
          style={{ opacity: settledCreditOpacity }}
          className="absolute bottom-4 right-4 z-20 text-[11px] text-muted-foreground"
        >
          {active.credit}
        </motion.p>
      </div>
    </section>
  );
}
