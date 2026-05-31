# Personal Brand & Web Development Portfolio

Scaffolded Next.js + TypeScript + Tailwind starter for a personal brand, portfolio, and agency website.

Quick start

```bash
npm install
npm run dev
```

Next steps:

- Add environment variables to `.env.local`
- Run `npx prisma migrate dev` after configuring the database
- Deploy to Vercel

Payments & webhooks
- Set `PAYSTACK_SECRET_KEY` in `.env.local` for Paystack integration.
- Server endpoint `POST /api/paystack/initialize` will initialize a transaction and return an `authorization_url`.
- Webhooks: configure your Paystack webhook to `POST /api/paystack/webhook` and set the Paystack secret key.

Prisma
- After updating `prisma/schema.prisma`, run:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

Blog, Testimonials, Booking
- Blog pages available under `/blog`.
- Testimonials page at `/testimonials`.
- Booking (Calendly) at `/booking` (set `NEXT_PUBLIC_CALENDLY_LINK`).
