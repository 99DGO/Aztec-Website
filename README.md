# Finance Club — Web Starter

Clean-room Next.js starter inspired by a public student finance club website. **No proprietary text, logos, or assets are included.**

## What you get
- Next.js 14 (App Router) + Tailwind CSS
- Pages: Home, Events, Research, About, Join, Member
- Components: Navbar, Footer, Hero, Partners
- Mock data for events, simple newsletter + application + checkout API stubs
- Accessible, responsive, light-weight UI

## Quickstart
```bash
pnpm i   # or npm i / yarn
pnpm dev # http://localhost:3000
```

## Configure payments (optional)
Implement Stripe Checkout / Payment Element in `app/api/checkout/route.ts` and a client checkout page.
- **Apple Pay:** enable in Stripe Dashboard and verify your domain. See Stripe docs.
- **TWINT (CH):** enable TWINT in Stripe and offer it in the Payment Element.

## Notes
- Replace placeholder text, events, and logos.
- Add real authentication (NextAuth, Clerk, or your own) to gate the Member Area.
- Hook newsletter/applications to your provider (Resend, MailerSend, Postmark, etc.).
