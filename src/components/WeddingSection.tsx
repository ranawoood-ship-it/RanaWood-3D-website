"use client";

import { motion } from "framer-motion";
import { Expand, Film, Heart, Play, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import type { PortfolioItem, SectionContentConfig } from "@/lib/types";
import { ImageLightbox, VideoLightbox } from "./Lightboxes";

interface WeddingSectionProps {
  weddingItems: PortfolioItem[];
  preWeddingItems: PortfolioItem[];
  content: SectionContentConfig;
  onBookService: (service: string) => void;
}

const TRADITIONS = [
  { label: "All Traditions", match: "" },
  { label: "Hindu Weddings", match: "hindu" },
  { label: "Muslim Weddings", match: "muslim" },
  { label: "Sikh Weddings", match: "sikh" },
  { label: "Christian Weddings", match: "christian" },
] as const;

export function WeddingSection({
  weddingItems,
  preWeddingItems,
  content,
  onBookService,
}: WeddingSectionProps) {
  const [traditionFilter, setTraditionFilter] = useState<string>("");
  const [lightboxItems, setLightboxItems] = useState<PortfolioItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<PortfolioItem | null>(null);

  const displayedWeddings = useMemo(() => {
    const base = !traditionFilter
      ? weddingItems
      : weddingItems.filter((i) =>
          (i.culture_tag || i.category || "").toLowerCase().includes(traditionFilter)
        );
    return base.slice(0, 10);
  }, [weddingItems, traditionFilter]);

  const weddingPhotos = useMemo(
    () => displayedWeddings.filter((i) => i.media_type === "photo"),
    [displayedWeddings]
  );
  const weddingVideos = useMemo(
    () => weddingItems.filter((i) => i.media_type !== "photo"),
    [weddingItems]
  );

  const displayedPreWeddings = useMemo(
    () => preWeddingItems.slice(0, 10),
    [preWeddingItems]
  );
  const preWeddingPhotos = useMemo(
    () => displayedPreWeddings.filter((i) => i.media_type === "photo"),
    [displayedPreWeddings]
  );
  const preWeddingVideos = useMemo(
    () => preWeddingItems.filter((i) => i.media_type !== "photo"),
    [preWeddingItems]
  );

  const openPhotoLightbox = (list: PortfolioItem[], idx: number) => {
    setLightboxItems(list);
    setLightboxIndex(idx);
  };

  return (
    <section
      id="wedding-shoot"
      className="relative border-t border-[#C9A44C]/15 bg-[#111111] py-24 xl:pl-60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Main Wedding Stories Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A44C]">
              <Heart className="h-3.5 w-3.5" />
              <span>02 • Luxury Weddings Across Four Sacred Traditions</span>
            </div>
            <h2 className="font-serif text-4xl font-bold tracking-wide text-[#F5F2EA] sm:text-5xl lg:text-6xl">
              {content.wedding_title || "WEDDING STORIES"}
            </h2>
            <p className="mt-2 font-serif text-xl italic text-[#E8D6A3] sm:text-2xl">
              {content.wedding_subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookService("Wedding Shoot")}
            className="self-start rounded-full bg-gradient-to-r from-[#C9A44C] to-[#E8D6A3] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0B0B0B] shadow-[0_0_28px_rgba(201,164,76,0.35)] transition hover:scale-[1.03] lg:self-auto"
          >
            Book Your Wedding Shoot
          </button>
        </motion.div>

        {/* Four Wedding Traditions Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {TRADITIONS.map((trad) => (
            <button
              key={trad.label}
              type="button"
              onClick={() => setTraditionFilter(trad.match)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                traditionFilter === trad.match
                  ? "border border-[#E8D6A3] bg-gradient-to-r from-[#C9A44C] to-[#E8D6A3] font-semibold text-[#0B0B0B]"
                  : "border border-[#C9A44C]/25 bg-[#171717] text-[#F5F2EA]/80 hover:border-[#C9A44C]"
              }`}
            >
              {trad.label}
            </button>
          ))}
        </div>

        {/* Transparent Showcase Notice if placeholders are active */}
        {displayedWeddings.some((i) => i.is_placeholder) && (
          <div className="mb-8 rounded-xl border border-[#C9A44C]/25 bg-[#171717]/90 px-4 py-3 text-xs text-[#E8D6A3]/90">
            <strong className="text-[#C9A44C]">Editorial Showcase:</strong> Curated
            wedding frames across Hindu, Muslim, Sikh &amp; Christian traditions. Replace
            or upload additional wedding photography and films anytime in the Admin
            Dashboard.
          </div>
        )}

        {/* Masonry Wedding Gallery (10 Selected Photographs) */}
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {displayedWeddings.map((item, idx) => {
            const isVideo = item.media_type !== "photo";
            const photoIdx = weddingPhotos.findIndex((p) => p.id === item.id);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.04, 0.25) }}
                onClick={() => {
                  if (isVideo) setActiveVideo(item);
                  else if (photoIdx !== -1) openPhotoLightbox(weddingPhotos, photoIdx);
                }}
                className="gold-border-glow group relative cursor-pointer break-inside-avoid overflow-hidden rounded-2xl bg-[#171717]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    loading="lazy"
                    className="w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                    {item.culture_tag && (
                      <span className="rounded-full border border-[#C9A44C]/50 bg-black/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E8D6A3]">
                        {item.culture_tag}
                      </span>
                    )}
                  </div>

                  <div className="absolute right-3 top-3 rounded-full border border-[#C9A44C]/45 bg-black/65 p-2 text-[#E8D6A3] transition group-hover:bg-[#C9A44C] group-hover:text-[#0B0B0B]">
                    {isVideo ? <Play className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
                  </div>

                  {isVideo && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E8D6A3] bg-black/65 text-[#E8D6A3] shadow-[0_0_25px_rgba(201,164,76,0.45)] transition group-hover:scale-110">
                        <Film className="h-6 w-6" />
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-serif text-xl font-semibold text-[#F5F2EA]">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-[#F5F2EA]/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Wedding Video Previews (when uploaded/linked in Admin) */}
        {weddingVideos.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-5 flex items-center gap-2 font-serif text-2xl font-semibold text-[#E8D6A3]">
              <Film className="h-5 w-5 text-[#C9A44C]" /> Wedding Cinema Previews
            </h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {weddingVideos.map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => setActiveVideo(vid)}
                  className="gold-border-glow group relative aspect-video cursor-pointer overflow-hidden rounded-2xl bg-black"
                >
                  <img
                    src={vid.image_url || "/media/weddings/indian-grand.jpg"}
                    alt={vid.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E8D6A3] bg-black/75 text-[#E8D6A3] transition group-hover:scale-110 group-hover:bg-[#C9A44C] group-hover:text-[#0B0B0B]">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 to-transparent p-4">
                    <div className="font-serif text-lg font-semibold text-[#F5F2EA]">
                      {vid.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SEPARATE SUBSECTION: PRE-WEDDING SHOOTS */}
        <div
          id="pre-wedding-shoots"
          className="mt-20 border-t border-[#C9A44C]/25 pt-16"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#C9A44C]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Curated Pre-Wedding Collection</span>
              </div>
              <h3 className="font-serif text-3xl font-bold tracking-wide text-[#F5F2EA] sm:text-4xl">
                {content.prewedding_title || "PRE-WEDDING SHOOTS"}
              </h3>
              <p className="mt-1.5 font-serif text-lg italic text-[#E8D6A3]">
                {content.prewedding_subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onBookService("Pre-Wedding Shoot")}
              className="self-start rounded-full border border-[#C9A44C]/60 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D6A3] transition hover:bg-[#C9A44C] hover:text-[#0B0B0B] md:self-auto"
            >
              Book Your Wedding Shoot
            </button>
          </div>

          {displayedPreWeddings.some((i) => i.is_placeholder) && (
            <div className="mb-6 rounded-xl border border-[#C9A44C]/25 bg-[#171717]/90 px-4 py-3 text-xs text-[#E8D6A3]/90">
              <strong className="text-[#C9A44C]">Google Drive Sync Notice:</strong> The
              linked Pre-Wedding Google Drive folder is currently private. Connect Google
              OAuth or upload up to 10 pre-wedding photographs and cinema previews in the
              Admin Dashboard to replace these demonstration frames.
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayedPreWeddings.map((item) => {
              const isVideo = item.media_type !== "photo";
              const photoIdx = preWeddingPhotos.findIndex((p) => p.id === item.id);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45 }}
                  onClick={() => {
                    if (isVideo) setActiveVideo(item);
                    else if (photoIdx !== -1)
                      openPhotoLightbox(preWeddingPhotos, photoIdx);
                  }}
                  className="gold-border-glow group relative cursor-pointer overflow-hidden rounded-2xl bg-[#171717]"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute right-3 top-3 rounded-full border border-[#C9A44C]/45 bg-black/65 p-2 text-[#E8D6A3] opacity-0 transition group-hover:opacity-100">
                      {isVideo ? <Play className="h-4 w-4" /> : <Expand className="h-4 w-4" />}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <h4 className="font-serif text-base font-semibold text-[#F5F2EA]">
                        {item.title}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-[11px] text-[#F5F2EA]/75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {preWeddingVideos.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {preWeddingVideos.map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => setActiveVideo(vid)}
                  className="gold-border-glow group relative aspect-video cursor-pointer overflow-hidden rounded-2xl bg-black"
                >
                  <img
                    src={vid.image_url || "/media/weddings/prewedding-1.jpg"}
                    alt={vid.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E8D6A3] bg-black/75 text-[#E8D6A3]">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                    <span className="font-serif text-lg font-semibold text-[#F5F2EA]">
                      {vid.title}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(i) => setLightboxIndex(i)}
        onBookSimilar={() => onBookService("Wedding Shoot")}
      />

      <VideoLightbox item={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
}
