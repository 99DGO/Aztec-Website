import { NextResponse } from "next/server";
export async function POST() {
  // TODO: handle mentorship applications
  return NextResponse.json({ ok: true, message: "Mentorship application received (stub)." });
}
