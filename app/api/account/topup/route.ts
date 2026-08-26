import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

// Adds funds to the signed-in user's balance and records a ledger entry so the
// account history reflects both top-ups and spends.
export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as { amountEur?: number };
  const amount = Number(body.amountEur);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 5000) {
    return NextResponse.json({ error: "Enter an amount between €1 and €5000." }, { status: 400 });
  }

  const db = getDb();
  const topUp = db.transaction((uid: number, amt: number) => {
    db.prepare("UPDATE users SET balance_eur = balance_eur + ? WHERE id = ?").run(amt, uid);
    db.prepare(
      "INSERT INTO ledger (user_id, kind, amount_eur, note) VALUES (?, 'topup', ?, 'Balance top-up')",
    ).run(uid, amt);
    return (db.prepare("SELECT balance_eur FROM users WHERE id = ?").get(uid) as { balance_eur: number })
      .balance_eur;
  });
  const balanceEur = topUp(user.id, amount);
  return NextResponse.json({ ok: true, balanceEur });
}
