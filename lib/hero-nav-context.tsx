"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface HeroNavContextValue {
  navRevealed: boolean;
  setNavRevealed: (revealed: boolean) => void;
}

// Defaults to revealed so pages without a Hero (e.g. /contact) always show the nav.
const HeroNavContext = createContext<HeroNavContextValue>({
  navRevealed: true,
  setNavRevealed: () => {},
});

export function HeroNavProvider({ children }: { children: ReactNode }) {
  const [navRevealed, setNavRevealed] = useState(true);
  return (
    <HeroNavContext.Provider value={{ navRevealed, setNavRevealed }}>
      {children}
    </HeroNavContext.Provider>
  );
}

export function useHeroNav() {
  return useContext(HeroNavContext);
}
