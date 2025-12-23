import { NextResponse } from "next/server";
export async function POST() {
  // TODO: handle file uploads (e.g., to S3) and notify via email
  return NextResponse.json({ ok: true, message: "Application received (stub)." });
}
