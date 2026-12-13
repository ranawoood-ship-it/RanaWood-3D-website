import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { createAdminUser, getDb, listAdminUsers } from "@/lib/db";
import type { AdminRole } from "@/lib/types";
import { isValidEmail, sanitizeText } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await requireAdmin(["SUPER_ADMIN"]);
  if (!session) {
    return NextResponse.json({ error: "Super Admin access required" }, { status: 403 });
  }
  return NextResponse.json({ users: listAdminUsers() });
}

export async function POST(req: Request) {
  const session = await requireAdmin(["SUPER_ADMIN"]);
  if (!session) {
    return NextResponse.json({ error: "Super Admin access required" }, { status: 403 });
  }

  try {
    const body = (await req.json()) as {
      username?: string;
      email?: string;
      password?: string;
      role?: string;
    };
    const username = sanitizeText(body.username, 40).toLowerCase();
    const email = sanitizeText(body.email, 120).toLowerCase();
    const password = String(body.password || "");
    const role: AdminRole = body.role === "SUPER_ADMIN" ? "SUPER_ADMIN" : "EDITOR";

    if (username.length < 3 || !/^[a-z0-9_.-]+$/.test(username)) {
      return NextResponse.json(
        { error: "Username must be at least 3 alphanumeric characters." },
        { status: 400 }
      );
    }
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Valid email required." }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    const created = createAdminUser({ username, email, password, role });
    return NextResponse.json({ ok: true, user: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not create admin user" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: Request) {
  const session = await requireAdmin(["SUPER_ADMIN"]);
  if (!session) {
    return NextResponse.json({ error: "Super Admin access required" }, { status: 403 });
  }
  const body = (await req.json()) as { id?: number; role?: string };
  const id = Number(body.id);
  const role: AdminRole = body.role === "SUPER_ADMIN" ? "SUPER_ADMIN" : "EDITOR";
  if (!id || id === session.id) {
    return NextResponse.json(
      { error: "Cannot change your own active Super Admin role." },
      { status: 400 }
    );
  }
  const db = getDb();
  db.prepare("UPDATE admin_users SET role = ? WHERE id = ?").run(role, id);
  return NextResponse.json({ ok: true, users: listAdminUsers() });
}

export async function DELETE(req: Request) {
  const session = await requireAdmin(["SUPER_ADMIN"]);
  if (!session) {
    return NextResponse.json({ error: "Super Admin access required" }, { status: 403 });
  }
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id || id === session.id) {
    return NextResponse.json(
      { error: "Cannot delete your own active session account." },
      { status: 400 }
    );
  }
  const db = getDb();
  db.prepare("DELETE FROM admin_users WHERE id = ?").run(id);
  return NextResponse.json({ ok: true, users: listAdminUsers() });
}
