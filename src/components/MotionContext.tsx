"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, useEffect, useState } from "react";

interface MotionContextValue {
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
}

const MotionContext = createContext<MotionContextValue>({
  reducedMotion: false,
  toggleReducedMotion: () => {},
});

export function useMotionPreferences() {
  return useContext(MotionContext);
}

interface MotionPreferencesProviderProps {
  defaultReducedMotion?: boolean;
  children: React.ReactNode;
}

export function MotionPreferencesProvider({
  defaultReducedMotion = false,
  children,
}: MotionPreferencesProviderProps) {
  const [reducedMotion, setReducedMotion] = useState(defaultReducedMotion);

  useEffect(() => {
    const saved = window.localStorage.getItem("ranawood-reduced-motion");
    if (saved === "true") {
      setReducedMotion(true);
      return;
    }
    if (saved === "false") {
      setReducedMotion(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReducedMotion(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? "true" : "false";
  }, [reducedMotion]);

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => {
      const next = !prev;
      window.localStorage.setItem("ranawood-reduced-motion", String(next));
      return next;
    });
  };

  return (
    <MotionContext.Provider value={{ reducedMotion, toggleReducedMotion }}>
      <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
}
