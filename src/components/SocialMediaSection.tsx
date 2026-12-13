"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Expand, Eye, Share2, Sparkles, X } from "lucide-react";
import { useState } from "react";
import type {
  PortfolioItem,
  SectionContentConfig,
  SiteSettings,
  SocialClient,
} from "@/lib/types";
import { ImageLightbox } from "./Lightboxes";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "./SocialIcons";

interface SocialMediaSectionProps {
  clients: SocialClient[];
  creatives: PortfolioItem[];
  settings: SiteSettings;
  content: SectionContentConfig;
  onBookService: (service: string) => void;
}

const SMM_SERVICES = [
  "Social Media Account Management",
  "Content Creation",
  "Reel Production",
  "Creative Graphic Designing",
  "Social Media Branding",
  "Content Strategy",
  "Account Growth & Engagement",
  "Campaign Management",
];

function extractInstagramUsername(url: string, handle: string): string {
  const m = url.match(/instagram\.com\/([^/?#]+)/i);
  if (m && m[1]) return m[1];
  return handle.replace(/^@/, "");
}

export function SocialMediaSection({
  clients,
  creatives,
  settings,
  content,
  onBookService,
}: SocialMediaSectionProps) {
  const [embedClient, setEmbedClient] = useState<SocialClient | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const platforms = [
    { name: "Instagram", icon: <InstagramIcon className="h-6 w-6" />, url: settings.instagram_url },
    { name: "Facebook", icon: <FacebookIcon className="h-6 w-6" />, url: settings.facebook_url },
    { name: "YouTube", icon: <YouTubeIcon className="h-6 w-6" />, url: settings.youtube_url },
    { name: "X (Twitter)", icon: <XTwitterIcon className="h-6 w-6" />, url: settings.x_url },
    { name: "LinkedIn", icon: <LinkedInIcon className="h-6 w-6" />, url: settings.linkedin_url },
  ];

  const embedUsername = embedClient
    ? extractInstagramUsername(embedClient.profile_url, embedClient.handle)
    : "";

  return (
    <section
      id="social-media"
      className="relative border-t border-[#C9A44C]/15 bg-[#0B0B0B] py-24 xl:pl-60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A44C]">
              <Share2 className="h-3.5 w-3.5" />
              <span>03 • Social Media Strategy & Digital Growth</span>
            </div>
            <h2 className="font-serif text-4xl font-bold tracking-wide text-[#F5F2EA] sm:text-5xl lg:text-6xl">
              {content.social_title || "SOCIAL MEDIA MANAGEMENT"}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F5F2EA]/75 sm:text-base">
              {content.social_subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookService("Social Media Management")}
            className="self-start rounded-full bg-gradient-to-r from-[#C9A44C] to-[#E8D6A3] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0B0B0B] shadow-[0_0_24px_rgba(201,164,76,0.28)] transition hover:scale-[1.03] lg:self-auto"
          >
            {content.social_cta_button || "GET A SOCIAL MEDIA STRATEGY"}
          </button>
        </motion.div>

        {/* Five Supported Social Media Platform Logos (Animated Icons) */}
        <div className="mb-12 rounded-2xl border border-[#C9A44C]/25 bg-[#171717]/80 p-6">
          <div className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A44C]">
            Managed Across Five Core Platforms
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {platforms.map((platform, idx) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, scale: 1.03 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col items-center justify-center gap-2.5 rounded-xl border border-[#C9A44C]/20 bg-[#0B0B0B]/70 px-4 py-5 text-[#E8D6A3] transition hover:border-[#C9A44C] hover:bg-[#C9A44C]/10 hover:text-[#F5F2EA]"
              >
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: idx * 0.35 }}
                >
                  {platform.icon}
                </motion.div>
                <span className="text-xs font-semibold tracking-wider">
                  {platform.name}
                </span>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Highlighted Services Grid */}
        <div className="mb-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SMM_SERVICES.map((service) => (
            <div
              key={service}
              className="flex items-center gap-3 rounded-xl border border-[#C9A44C]/20 bg-[#171717]/75 px-4 py-3.5"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C9A44C]" />
              <span className="text-xs font-medium tracking-wide text-[#F5F2EA]/90">
                {service}
              </span>
            </div>
          ))}
        </div>

        {/* Five Instagram Portfolio Accounts */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-2xl font-semibold text-[#E8D6A3]">
            Managed Instagram Portfolios
          </h3>
          <span className="text-xs text-[#F5F2EA]/60">
            Click any card to visit Instagram or preview profile embed
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, idx) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="gold-border-glow flex flex-col justify-between rounded-2xl bg-[#171717] p-6"
            >
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#C9A44C]/50 bg-[#0B0B0B] text-[#C9A44C]">
                    {client.logo_url ? (
                      <img
                        src={client.logo_url}
                        alt={client.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <InstagramIcon className="h-6 w-6" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="truncate font-serif text-xl font-semibold text-[#F5F2EA]">
                      {client.name}
                    </h4>
                    <p className="truncate text-xs font-medium text-[#C9A44C]">
                      {client.handle}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#F5F2EA]/75">
                  {client.description}
                </p>

                {client.services_tags && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {client.services_tags.split(",").map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#C9A44C]/20 bg-[#0B0B0B] px-2.5 py-0.5 text-[10px] text-[#E8D6A3]/85"
                      >
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-6 flex gap-2 border-t border-white/10 pt-4">
                <a
                  href={client.profile_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C9A44C]/45 bg-[#0B0B0B] py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E8D6A3] transition hover:bg-[#C9A44C] hover:text-[#0B0B0B]"
                >
                  Visit Profile <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setEmbedClient(client)}
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-white/15 bg-[#0B0B0B] px-3.5 py-2.5 text-[11px] font-semibold text-[#F5F2EA]/80 transition hover:border-[#C9A44C] hover:text-[#E8D6A3]"
                  title="Preview Instagram Embed"
                >
                  <Eye className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Campaign Creatives & Screenshots Showcase (Admin Uploaded) */}
        {creatives.length > 0 && (
          <div className="mt-14">
            <h3 className="mb-5 font-serif text-2xl font-semibold text-[#E8D6A3]">
              Campaign Creatives &amp; Social Media Work
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {creatives.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  onClick={() => setLightboxIndex(idx)}
                  className="gold-border-glow group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#171717]"
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute right-3 top-3 rounded-full border border-[#C9A44C]/45 bg-black/60 p-2 text-[#E8D6A3] opacity-0 transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C9A44C]">
                      {item.category}
                    </span>
                    <h4 className="mt-1 font-serif text-lg font-semibold text-[#F5F2EA]">
                      {item.title}
                    </h4>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Prominent Social Media Strategy CTA Banner */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 rounded-3xl border border-[#C9A44C]/40 bg-gradient-to-r from-[#171717] via-[#1b1710] to-[#171717] p-8 text-center shadow-[0_0_40px_rgba(201,164,76,0.12)] sm:flex-row sm:text-left">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C9A44C]">
              <Sparkles className="h-3.5 w-3.5" /> Digital Growth Partnership
            </div>
            <h3 className="mt-2 font-serif text-3xl font-bold text-[#F5F2EA]">
              {content.social_cta_heading || "Let's Grow Your Brand Together"}
            </h3>
            <p className="mt-1 text-xs text-[#F5F2EA]/75">
              Custom reels, cohesive visual grids, campaign calendars &amp; growth
              analytics tailored to your brand.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookService("Social Media Management")}
            className="shrink-0 rounded-full bg-gradient-to-r from-[#C9A44C] via-[#E8D6A3] to-[#C9A44C] px-8 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0B0B0B] shadow-[0_0_28px_rgba(201,164,76,0.35)] transition hover:scale-[1.03]"
          >
            {content.social_cta_button || "GET A SOCIAL MEDIA STRATEGY"}
          </button>
        </div>
      </div>

      {/* Instagram Embed Preview Modal */}
      <AnimatePresence>
        {embedClient && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setEmbedClient(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-[#C9A44C]/40 bg-[#111111] p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-xl font-bold text-[#E8D6A3]">
                    {embedClient.name}
                  </h4>
                  <p className="text-xs text-[#C9A44C]">{embedClient.handle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEmbedClient(null)}
                  className="rounded-full border border-[#C9A44C]/40 p-2 text-[#E8D6A3]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/10 bg-black">
                <iframe
                  src={`https://www.instagram.com/${embedUsername}/embed`}
                  title={`${embedClient.name} Instagram`}
                  className="h-full w-full bg-white"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-[11px] text-[#F5F2EA]/60">
                  If Instagram restricts embedding in your browser, open directly below.
                </span>
                <a
                  href={embedClient.profile_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full bg-[#C9A44C] px-4 py-2 text-xs font-bold text-[#0B0B0B]"
                >
                  Open Instagram →
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ImageLightbox
        items={creatives}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(i) => setLightboxIndex(i)}
        onBookSimilar={() => onBookService("Social Media Management")}
      />
    </section>
  );
}
