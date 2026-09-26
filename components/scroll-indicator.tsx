"use client";

import { useEffect, useRef, useState } from "react";

const TRACK_HEIGHT_VH = 35;
const MIN_THUMB_PERCENT = 22;
const MAX_THUMB_PERCENT = 60;

export default function ScrollIndicator() {
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [thumbPercent, setThumbPercent] = useState(MIN_THUMB_PERCENT);
  const [hovering, setHovering] = useState(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const p = scrollable > 0 ? window.scrollY / scrollable : 0;
      setProgress(Math.min(1, Math.max(0, p)));

      const ratio = (window.innerHeight / document.documentElement.scrollHeight) * 100;
      setThumbPercent(Math.min(MAX_THUMB_PERCENT, Math.max(MIN_THUMB_PERCENT, ratio)));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollToPointer = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: p * scrollable });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    scrollToPointer(e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    scrollToPointer(e.clientY);
  };

  const stopDragging = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const thumbTopPercent = progress * (100 - thumbPercent);
  const expanded = hovering || dragging;

  return (
    <div
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 items-center justify-center md:flex"
      style={{ height: `${TRACK_HEIGHT_VH}vh`, width: "20px", cursor: dragging ? "grabbing" : "pointer" }}
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
    >
      <div
        ref={trackRef}
        className="relative h-full rounded-full bg-border transition-[width] duration-200 ease-out"
        style={{ width: expanded ? "5px" : "3px" }}
      >
        <div
          className="absolute left-0 w-full rounded-full bg-foreground/70 transition-[top] duration-100 ease-out"
          style={{ height: `${thumbPercent}%`, top: `${thumbTopPercent}%` }}
        />
      </div>
    </div>
  );
}
