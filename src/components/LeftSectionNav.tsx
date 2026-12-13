"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Layers, X } from "lucide-react";
import { useEffect, useState } from "react";

export const MAIN_SECTIONS = [
  { id: "product-shoot", number: "01", label: "Product Shoot" },
  { id: "wedding-shoot", number: "02", label: "Wedding Shoot" },
  { id: "social-media", number: "03", label: "Social Media Management" },
  { id: "filmmaking", number: "04", label: "Film Making & Documentary" },
  { id: "event-coverage", number: "05", label: "All Types of Event Coverage" },
] as const;

export function LeftSectionNav() {
  const [activeId, setActiveId] = useState<string>("product-shoot");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    MAIN_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(sec.id);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const navigateTo = (id: string) => {
    setActiveId(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeSection = MAIN_SECTIONS.find((s) => s.id === activeId) || MAIN_SECTIONS[0];

  return (
    <>
      {/* Desktop Fixed / Collapsible Left Vertical Navigation Menu */}
      <aside
        aria-label="Main Divisions Navigation"
        className="fixed left-4 top-1/2 z-40 hidden -translate-y-1/2 xl:flex xl:items-center"
      >
        <div
          className={`flex flex-col rounded-2xl border border-[#C9A44C]/30 bg-[#0B0B0B]/88 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-all duration-300 ${
            collapsed ? "w-12 items-center p-2" : "w-64 p-3"
          }`}
        >
          <div className="mb-2 flex w-full items-center justify-between border-b border-[#C9A44C]/20 pb-2">
            {!collapsed && (
              <span className="pl-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A44C]">
                Studio Divisions
              </span>
            )}
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? "Expand section menu" : "Collapse section menu"}
              className="rounded-full p-1 text-[#E8D6A3] transition hover:bg-[#C9A44C]/15"
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          </div>

          <nav className="flex w-full flex-col gap-1.5">
            {MAIN_SECTIONS.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => navigateTo(sec.id)}
                  title={sec.label}
                  className={`relative flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition-colors ${
                    isActive
                      ? "text-[#E8D6A3]"
                      : "text-[#F5F2EA]/70 hover:bg-[#171717] hover:text-[#F5F2EA]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeDivisionPill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl border-l-2 border-[#C9A44C] bg-gradient-to-r from-[#C9A44C]/25 to-[#C9A44C]/5"
                    />
                  )}
                  <span
                    className={`relative z-10 font-serif text-xs font-semibold ${
                      isActive ? "text-[#C9A44C]" : "text-[#C9A44C]/60"
                    }`}
                  >
                    {sec.number}
                  </span>
                  {!collapsed && (
                    <span className="relative z-10 truncate text-xs font-medium tracking-wide">
                      {sec.label}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Tablet & Mobile Collapsible Vertical Menu + Quick Bar */}
      <div className="sticky top-[78px] z-30 border-b border-[#C9A44C]/20 bg-[#0B0B0B]/92 backdrop-blur-md xl:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/40 bg-[#171717] px-3.5 py-1.5 text-xs font-semibold text-[#E8D6A3]"
          >
            <Layers className="h-3.5 w-3.5 text-[#C9A44C]" />
            <span>
              {activeSection.number} • {activeSection.label}
            </span>
          </button>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {MAIN_SECTIONS.map((sec) => {
              const isActive = activeId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => navigateTo(sec.id)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                    isActive
                      ? "bg-[#C9A44C] text-[#0B0B0B]"
                      : "border border-[#C9A44C]/20 bg-[#171717] text-[#E8D6A3]/80"
                  }`}
                >
                  {sec.number}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#C9A44C]/20 bg-[#0B0B0B]/98 px-4 py-3"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A44C]">
                  Jump to Division
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full p-1 text-[#E8D6A3]"
                  aria-label="Close divisions menu"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {MAIN_SECTIONS.map((sec) => {
                  const isActive = activeId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => navigateTo(sec.id)}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium ${
                        isActive
                          ? "bg-[#C9A44C] text-[#0B0B0B]"
                          : "border border-[#C9A44C]/20 bg-[#171717] text-[#F5F2EA]"
                      }`}
                    >
                      <span className="font-serif font-bold">{sec.number}</span>
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
