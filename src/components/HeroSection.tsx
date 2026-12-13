"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Camera, Clapperboard, Sparkles } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import type { SiteSettings } from "@/lib/types";
import { useMotionPreferences } from "./MotionContext";

const Cinematic3DScene = dynamic(
  () => import("./Cinematic3DScene").then((m) => m.Cinematic3DScene),
  { ssr: false }
);

interface HeroSectionProps {
  settings: SiteSettings;
}

const DISCIPLINES = [
  "Product Shoot",
  "Wedding Stories",
  "Pre-Wedding Cinema",
  "Social Media Management",
  "Film Making & Documentary",
  "All Types of Event Coverage",
];

export function HeroSection({ settings }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionPreferences();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  useEffect(() => {
    if (reducedMotion || !contentRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".hero-gsap-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, contentRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const titleWords = settings.hero_title.trim().split(/\s+/);
  const lineOne = titleWords[0] || "RANAWOOD";
  const lineTwo = titleWords.slice(1).join(" ") || "PRODUCTION";

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B0B0B] pt-32 pb-20"
    >
      {/* Parallax Atmospheric Backdrop */}
      <motion.div
        style={{ y: reducedMotion ? 0 : bgY }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-luminosity"
          style={{ backgroundImage: "url('/media/weddings/indian-grand.jpg')" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,164,76,0.16)_0%,rgba(11,11,11,0.9)_58%,#0B0B0B_100%)]" />
        <div className="cinematic-grain absolute inset-0 opacity-60" />
      </motion.div>

      {/* Interactive Three.js / React Three Fiber 3D Cinema Lens & Golden Particles */}
      <Cinematic3DScene
        enable3D={settings.theme_settings.enable_3d}
        enableParticles={settings.theme_settings.enable_particles}
        reducedMotion={reducedMotion}
        accentColor={settings.theme_settings.accent_color || "#C9A44C"}
      />

      <motion.div
        ref={contentRef}
        style={{ opacity: reducedMotion ? 1 : textOpacity }}
        className="pointer-events-none relative z-10 mx-auto max-w-6xl px-6 text-center"
      >
        <div className="hero-gsap-stagger pointer-events-auto mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/40 bg-[#171717]/80 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#E8D6A3] backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#C9A44C]" />
          <span>{settings.hero_eyebrow}</span>
        </div>

        <h1 className="hero-gsap-stagger gold-gradient-text font-serif text-5xl font-bold leading-[0.95] tracking-[0.08em] uppercase sm:text-7xl lg:text-8xl">
          <span className="block">{lineOne}</span>
          <span className="mt-1 block text-3xl tracking-[0.24em] sm:text-5xl lg:text-6xl">
            {lineTwo}
          </span>
        </h1>

        <p className="hero-gsap-stagger mx-auto mt-6 max-w-3xl font-serif text-xl italic tracking-wide text-[#E8D6A3] sm:text-3xl">
          &ldquo;{settings.hero_subtitle}&rdquo;
        </p>

        <p className="hero-gsap-stagger mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#F5F2EA]/75 sm:text-base">
          An international luxury visual production house crafting couture product
          editorials, authentic wedding cinema, brand documentaries, live event
          productions, and strategic digital storytelling.
        </p>

        <div className="hero-gsap-stagger pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#booking"
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C9A44C] via-[#E8D6A3] to-[#C9A44C] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#0B0B0B] shadow-[0_0_32px_rgba(201,164,76,0.35)] transition hover:scale-[1.03]"
          >
            <Camera className="h-4 w-4" />
            Book Your Production
          </a>
          <a
            href="#product-shoot"
            className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A44C]/55 bg-[#171717]/75 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D6A3] backdrop-blur-md transition hover:border-[#E8D6A3] hover:bg-[#C9A44C]/15"
          >
            <Clapperboard className="h-4 w-4" />
            Explore 5 Divisions
          </a>
        </div>

        <div className="hero-gsap-stagger mx-auto mt-12 flex max-w-4xl flex-wrap items-center justify-center gap-2">
          {DISCIPLINES.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#C9A44C]/20 bg-[#171717]/65 px-3.5 py-1 text-[11px] tracking-[0.12em] text-[#F5F2EA]/75 backdrop-blur-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <a
          href="#product-shoot"
          aria-label="Scroll to Portfolio"
          className="pointer-events-auto mt-10 inline-flex animate-bounce flex-col items-center gap-1 text-[11px] uppercase tracking-[0.25em] text-[#C9A44C]/80 transition hover:text-[#E8D6A3]"
        >
          <span>Discover</span>
          <ArrowDown className="h-4 w-4" />
        </a>
      </motion.div>
    </section>
  );
}
