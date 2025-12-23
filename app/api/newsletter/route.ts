import { NextResponse } from "next/server";
export async function POST() {
  // TODO: forward to your email/newsletter provider
  return NextResponse.json({ ok: true, message: "Subscribed (stub)." });
}
