import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const ALLOWED_IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

export async function POST(req: Request) {
  const ip = getClientIp(req.headers);
  const limit = checkRateLimit(`feedback-upload:${ip}`, 8, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many uploads. Please retry in ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No photograph uploaded." }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_IMAGE_EXT.has(ext)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, and WEBP photographs are permitted." },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Client photograph must be 5MB or smaller." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const destDir = path.join(process.cwd(), "public", "media", "feedback");
    fs.mkdirSync(destDir, { recursive: true });
    const filename = `client-${Date.now()}-${Math.floor(Math.random() * 10000)}${ext}`;
    fs.writeFileSync(path.join(destDir, filename), buffer);

    return NextResponse.json(
      { ok: true, url: `/media/feedback/${filename}` },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Unable to upload photograph." }, { status: 500 });
  }
}
