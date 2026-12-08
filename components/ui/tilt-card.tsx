"use client";

import { useRef, useState, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  tilt?: number;
  shade?: number;
}

export function TiltCard({ children, className = "", tilt = 10, shade = 60 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("");
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const PERSP = "800px"; // ds-allow-hardcode: 3D perspective distance, not a design token
  const EASE = "0.15s ease"; // ds-allow-hardcode: physics easing constant, not a design token

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotX = (y - 0.5) * tilt * 2;
    const rotY = (x - 0.5) * -tilt * 2;
    setTransform(`perspective(${PERSP}) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(0.98,0.98,0.98)`);
    setGlare({ x: x * 100, y: y * 100, opacity: (shade / 100) * 0.25 });
  }

  function handleLeave() {
    setTransform(`perspective(${PERSP}) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)`);
    setGlare((g) => ({ ...g, opacity: 0 }));
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden ${className}`}
      style={{ transform, transition: `transform ${EASE}`, transformStyle: "preserve-3d" }}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}), transparent 60%)`,
          transition: `opacity ${EASE}`,
        }}
      />
    </div>
  );
}
