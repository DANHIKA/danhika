"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { useTheme } from "next-themes";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import SquishSwitch from "@/components/SquishSwitch";

export const ThemeToggleButton4 = ({
  className = "",
}: {
  className?: string;
}) => {
  const { setTheme } = useTheme();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    setMounted(true);
    // Sync with actual theme state
    const isDark = document.documentElement.classList.contains("dark");
    setIsDarkMode(isDark);
  }, []);

  useEffect(() => {
    // Watch for theme changes from next-themes
    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains("dark");
      setIsDarkMode(isDark);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const applyTheme = useCallback((dark: boolean) => {
    document.documentElement.classList.toggle("dark", dark);
    setIsDarkMode(dark);
    setTheme(dark ? "dark" : "light");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [setTheme]);

  const toggleTheme = useCallback(async (dark: boolean) => {
    if (!wrapperRef.current || !document.startViewTransition) {
      applyTheme(dark);
      return;
    }

    try {
      const { top, left, width, height } = wrapperRef.current.getBoundingClientRect();
      const y = top + height / 2;
      const x = left + width / 2;

      await document.startViewTransition(() => {
        flushSync(() => {
          applyTheme(dark);
        });
      }).ready;

      const right = window.innerWidth - left;
      const bottom = window.innerHeight - top;
      const maxRad = Math.hypot(Math.max(left, right), Math.max(top, bottom));

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRad}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 700,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    } catch {
      applyTheme(dark);
    }
  }, [applyTheme]);

  if (!mounted) {
    return (
      <span
        ref={wrapperRef}
        className={cn("inline-flex items-center justify-center", className)}
      />
    );
  }

  return (
    <span ref={wrapperRef} className={cn("inline-flex items-center justify-center", className)}>
      <SquishSwitch
        id="theme-toggle-switch"
        checked={isDarkMode}
        onChange={toggleTheme}
        ariaLabel="Toggle theme"
        width={44}
        height={24}
        trackColor="var(--muted)"
        trackOnColor="var(--foreground)"
      />
    </span>
  );
};
