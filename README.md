# Next Stripe Commerce

A Next.js storefront scaffold for a fully branded checkout page using Stripe
Payment Element.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Stripe Payment Element
- Stripe webhook route

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your Stripe test keys to `.env.local`:

```bash
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key
STRIPE_SECRET_KEY=your_secret_key
STRIPE_WEBHOOK_SECRET=your_webhook_signing_secret
```

Then open `http://localhost:3000`.

## Starting Another Store

Use this repository as the baseline for new storefronts:

```bash
git clone /root/next-stripe-commerce new-store-name
cd new-store-name
cp .env.example .env.local
npm install
```

For each new store, update the product data in `src/lib/products.ts`, change
the brand text in the shared components, set that store's Stripe keys in
`.env.local`, and run it on a separate port or service name.

## Docker Deployment

Build the production image with the public Stripe key available at build time:

```bash
docker build \
  --build-arg NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key \
  -t next-stripe-commerce:latest .
```

Run the container with server-side Stripe secrets injected at runtime:

```bash
docker run -d \
  --name next-stripe-commerce \
  --restart unless-stopped \
  -p 3000:3000 \
  -e NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_publishable_key \
  -e STRIPE_SECRET_KEY=your_secret_key \
  -e STRIPE_WEBHOOK_SECRET=your_webhook_signing_secret \
  next-stripe-commerce:latest
```

You can also copy `docker-compose.example.yml` to `docker-compose.yml`, set the
environment variables in your shell or deployment system, and run:

```bash
docker compose up -d --build
```

## Current Checkout Flow

1. `/checkout` renders a branded checkout page.
2. The client posts cart line IDs to `/api/create-payment-intent`.
3. The API recalculates prices server-side from `src/lib/products.ts`.
4. Stripe returns a PaymentIntent `client_secret`.
5. Payment Element collects payment details on your domain.
6. Stripe sends final payment status to `/api/webhooks/stripe`.

## Development Notes

- Replace `src/lib/products.ts` with Supabase or another database when the real
  catalog is ready.
- Do not trust prices submitted from the browser. Keep final pricing on the
  server.
- Treat webhook events as the source of truth for paid orders.
- Use Stripe CLI for local webhook testing:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```
