import { NextResponse } from "next/server";
export async function POST() {
  // TODO: create Stripe Checkout session with Payment Element for cards, Apple Pay, and TWINT (CH)
  // See: https://docs.stripe.com/apple-pay and https://docs.stripe.com/payments/twint
  return NextResponse.json({ ok: true, message: "Checkout session stub. Integrate Stripe server-side here." });
}
