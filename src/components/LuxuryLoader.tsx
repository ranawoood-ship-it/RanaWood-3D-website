"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useMotionPreferences } from "./MotionContext";

interface LuxuryLoaderProps {
  logoUrl: string;
  companyName: string;
  tagline: string;
}

export function LuxuryLoader({ logoUrl, companyName, tagline }: LuxuryLoaderProps) {
  const [visible, setVisible] = useState(true);
  const { reducedMotion } = useMotionPreferences();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), reducedMotion ? 300 : 1050);
    return () => clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reducedMotion ? 0.15 : 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0B] px-6 text-center"
        >
          <div className="relative mb-6 flex h-32 w-32 items-center justify-center">
            {!reducedMotion && (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border border-[#C9A44C]/35 border-t-[#E8D6A3]"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-2 rounded-full border border-[#C9A44C]/20 border-b-[#C9A44C]"
                />
              </>
            )}
            <img
              src={logoUrl || "/media/brand/logo.jpg"}
              alt={companyName}
              className="h-24 w-24 rounded-full border border-[#C9A44C]/60 object-cover shadow-[0_0_35px_rgba(201,164,76,0.35)]"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="font-serif text-2xl font-bold tracking-[0.26em] text-[#E8D6A3] uppercase sm:text-3xl"
          >
            {companyName}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="mt-2 max-w-md text-[11px] tracking-[0.2em] text-[#C9A44C]/90 uppercase"
          >
            {tagline}
          </motion.p>

          <div className="mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-[#171717]">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: reducedMotion ? 0.25 : 0.95, ease: "easeInOut" }}
              className="h-full w-full bg-gradient-to-r from-[#8C6F2E] via-[#E8D6A3] to-[#C9A44C]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
