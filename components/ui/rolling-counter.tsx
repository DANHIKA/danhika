"use client";

import { useEffect, useRef } from "react";
import { animate, useMotionValue, useTransform, motion } from "framer-motion";

interface RollingCounterProps {
  value: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export function RollingCounter({ value, duration = 1.4, className = "", prefix = "", suffix = "" }: RollingCounterProps) {
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) => Math.round(v));
  const prevValue = useRef(0);

  useEffect(() => {
    const ctrl = animate(motionVal, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      from: prevValue.current,
    });
    prevValue.current = value;
    return () => ctrl.stop();
  }, [value, duration, motionVal]);

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}
