"use client";

import { motion } from "framer-motion";
import { Expand, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import type {
  PortfolioCategory,
  PortfolioItem,
  SectionContentConfig,
} from "@/lib/types";
import { ImageLightbox } from "./Lightboxes";

interface ProductSectionProps {
  items: PortfolioItem[];
  categories: PortfolioCategory[];
  content: SectionContentConfig;
  onBookService: (service: string) => void;
}

export function ProductSection({
  items,
  categories,
  content,
  onBookService,
}: ProductSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterNames = useMemo(() => {
    const dbNames = categories.map((c) => c.name);
    const itemCats = items.map((i) => i.category);
    return ["All", ...Array.from(new Set([...dbNames, ...itemCats]))];
  }, [categories, items]);

  const filtered = useMemo(() => {
    const list =
      selectedCategory === "All"
        ? items
        : items.filter((i) => i.category === selectedCategory);
    return list.slice(0, 12);
  }, [items, selectedCategory]);

  return (
    <section
      id="product-shoot"
      className="relative border-t border-[#C9A44C]/15 bg-[#0B0B0B] py-24 xl:pl-60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A44C]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>01 • Fashion & Commercial Studio</span>
            </div>
            <h2 className="font-serif text-4xl font-bold tracking-wide text-[#F5F2EA] sm:text-5xl lg:text-6xl">
              {content.product_title || "PRODUCT SHOOT"}
            </h2>
            <p className="mt-2 font-serif text-xl italic text-[#E8D6A3] sm:text-2xl">
              {content.product_subtitle}
            </p>
            {content.product_description && (
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#F5F2EA]/70 sm:text-sm">
                {content.product_description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => onBookService("Product Shoot")}
            className="self-start rounded-full bg-gradient-to-r from-[#C9A44C] to-[#E8D6A3] px-7 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0B0B0B] shadow-[0_0_24px_rgba(201,164,76,0.3)] transition hover:scale-[1.03] md:self-auto"
          >
            Book a Product Shoot
          </button>
        </motion.div>

        {/* Category Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {filterNames.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium tracking-wider transition ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-[#C9A44C] to-[#E8D6A3] text-[#0B0B0B]"
                  : "border border-[#C9A44C]/25 bg-[#171717] text-[#F5F2EA]/75 hover:border-[#C9A44C]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Editorial Gallery with Large Spacing */}
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filtered.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.25) }}
              onClick={() => setLightboxIndex(idx)}
              className="gold-border-glow group relative cursor-pointer break-inside-avoid overflow-hidden rounded-2xl bg-[#171717]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image_url}
                  alt={item.title}
                  loading="lazy"
                  className="w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition duration-300 group-hover:opacity-95" />
                <div className="absolute right-3 top-3 rounded-full border border-[#C9A44C]/45 bg-black/60 p-2 text-[#E8D6A3] opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9A44C]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[#F5F2EA]">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ImageLightbox
        items={filtered}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(i) => setLightboxIndex(i)}
        onBookSimilar={() => onBookService("Product Shoot")}
      />
    </section>
  );
}
