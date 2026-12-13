# RanaWood PRODUCTION — Full-Stack Luxury 3D Cinematic Website

**Tagline:** *WE DON'T JUST CAPTURE MOMENTS. WE CREATE STORIES.*  
**Owner / Founder:** Ashish Rana (`@ashish_withtvl`)  
**Studio Contact:** `7070787574` | `ranawoood@gmail.com`

## Architecture & Tech Stack
- **Frontend & 3D Experience:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`) interactive 3D cinema lens & golden particles, GSAP ScrollTrigger, Framer Motion, Lucide Icons, and a Reduced Motion accessibility toggle
- **Backend & Database:** Next.js API Routes + built-in SQLite (`node:sqlite` at `data/ranawood.db`) + Supabase PostgreSQL schema (`supabase/schema.sql`)
- **Authentication & RBAC:** `scrypt` salted password hashing + HMAC-SHA256 HTTP-only signed session cookies + role-based access control (`SUPER_ADMIN`, `EDITOR`)
- **Email Dispatch:** Resend API (`RESEND_API_KEY`) or Nodemailer SMTP (`SMTP_*`) with automatic local `.eml` outbox archiving (`data/outbox/`) & DB logging (`email_logs`)
- **Media & Google Drive:** Local upload storage (`public/media/`) + public/authorized Google Drive folder importer + Google OAuth 2.0 profile sync
- **SEO & Discovery:** Dynamic Open Graph metadata, `sitemap.xml`, `robots.txt`, semantic landmarks, and lazy-loaded media

## Five Main Studio Divisions
1. **Product Shoot** (`PRODUCT SHOOT`) — 10 fashion editorial photographs, category filters, fullscreen lightbox
2. **Wedding Shoot** (`WEDDING STORIES` & `PRE-WEDDING SHOOTS`) — Hindu, Muslim, Sikh & Christian wedding traditions + separate Pre-Wedding showcase
3. **Social Media Management** (`SOCIAL MEDIA MANAGEMENT`) — 5 platforms (Instagram, Facebook, YouTube, X, LinkedIn), 5 managed Instagram client cards with embed preview, campaign creatives gallery
4. **Film Making & Documentary** (`FILM MAKING & DOCUMENTARY`) — 6 YouTube films with auto-fetched thumbnails & fullscreen player + 3 Instagram Reels
5. **All Types of Event Coverage** (`EVENTS & CELEBRATIONS`) — 12 curated real event photographs across 9 event categories

## Quick Start
1. Double-click `start-website.bat`, or run:
   ```powershell
   $env:PATH = "C:\Users\Ashis\.gemini\antigravity\scratch\.toolchain\nodejs;$env:PATH"
   npm.cmd run build
   npm.cmd run start
   ```
2. Open `http://localhost:3000`
3. Admin Dashboard: `http://localhost:3000/admin` (login at `/admin/login`)
   - Default Super Admin username: `ashishrana`
   - Default password: `ranawood2026` *(update immediately in Admin -> Settings & Backup)*
