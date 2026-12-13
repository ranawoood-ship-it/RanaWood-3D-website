"use client";

import { motion } from "framer-motion";
import { Award, Mail, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { InstagramIcon } from "./SocialIcons";

interface OwnerSectionProps {
  settings: SiteSettings;
}

export function OwnerSection({ settings }: OwnerSectionProps) {
  const founderInstagramHandle = settings.founder_instagram.replace(/^@/, "");
  const founderInstagramUrl = `https://www.instagram.com/${founderInstagramHandle}/`;

  return (
    <section
      id="owner-profile"
      className="relative border-t border-[#C9A44C]/25 bg-gradient-to-b from-[#0B0B0B] via-[#12100b] to-[#0B0B0B] py-20 xl:pl-60"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="overflow-hidden rounded-3xl border border-[#C9A44C]/40 bg-[#111111] p-8 shadow-[0_0_55px_rgba(201,164,76,0.12)] sm:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Portrait Column */}
            <div className="flex justify-center md:col-span-4">
              <a
                href={founderInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
              >
                <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#C9A44C]/40 via-[#E8D6A3]/15 to-transparent blur-md transition group-hover:opacity-100" />
                <img
                  src={settings.founder_image_url || "/media/brand/ashish-rana.jpg"}
                  alt={`${settings.founder_name} (${settings.founder_instagram})`}
                  className="relative h-44 w-44 rounded-full border-2 border-[#C9A44C] object-cover shadow-[0_0_32px_rgba(201,164,76,0.3)] transition duration-500 group-hover:scale-[1.03] sm:h-48 sm:w-48"
                />
              </a>
            </div>

            {/* Black & Gold Executive Bio Column */}
            <div className="text-center md:col-span-8 md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/40 bg-[#0B0B0B] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C9A44C]">
                <Award className="h-3.5 w-3.5" />
                <span>Founder &amp; Creative Director</span>
              </div>

              <h2 className="mt-4 font-serif text-4xl font-bold tracking-wide text-[#F5F2EA] sm:text-5xl">
                {settings.founder_name}
              </h2>
              <p className="mt-1 font-serif text-lg italic text-[#E8D6A3]">
                {settings.company_name} — &ldquo;{settings.tagline}&rdquo;
              </p>

              <p className="mt-4 max-w-2xl text-xs leading-relaxed text-[#F5F2EA]/75 sm:text-sm">
                Directing luxury wedding narratives, couture fashion editorials,
                broadcast documentaries, and high-impact digital campaigns with a
                signature cinematic eye. Connect directly for bespoke commissions.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <a
                  href={`tel:${settings.phone}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/50 bg-[#0B0B0B] px-5 py-2.5 text-xs font-semibold text-[#E8D6A3] transition hover:bg-[#C9A44C] hover:text-[#0B0B0B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#C9A44C] group-hover:text-inherit" />
                  <span>{settings.phone}</span>
                </a>

                <a
                  href={`mailto:${settings.founder_email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/50 bg-[#0B0B0B] px-5 py-2.5 text-xs font-semibold text-[#E8D6A3] transition hover:bg-[#C9A44C] hover:text-[#0B0B0B]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C9A44C]" />
                  <span>{settings.founder_email}</span>
                </a>

                <a
                  href={founderInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C9A44C] to-[#E8D6A3] px-5 py-2.5 text-xs font-bold text-[#0B0B0B] shadow-[0_0_20px_rgba(201,164,76,0.28)] transition hover:scale-[1.03]"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  <span>{settings.founder_instagram}</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
