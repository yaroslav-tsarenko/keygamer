import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { hashPassword } from "@/lib/auth";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | { token?: string; password?: string }
    | null;
  if (!body?.token || !body?.password) {
    return NextResponse.json({ error: "Missing token or password" }, { status: 400 });
  }
  if (body.password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
  }

  const db = getDb();
  const row = db
    .prepare("SELECT user_id, expires_at, used FROM password_resets WHERE token = ?")
    .get(body.token) as { user_id: number; expires_at: string; used: number } | undefined;

  if (!row || row.used || new Date(row.expires_at) < new Date()) {
    return NextResponse.json({ error: "This reset link is invalid or expired" }, { status: 400 });
  }

  db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(
    hashPassword(body.password),
    row.user_id,
  );
  db.prepare("UPDATE password_resets SET used = 1 WHERE token = ?").run(body.token);
  // Invalidate existing sessions after a password change.
  db.prepare("DELETE FROM sessions WHERE user_id = ?").run(row.user_id);

  return NextResponse.json({ ok: true });
}
