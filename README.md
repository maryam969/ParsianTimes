# Parsian Times Shop

A Next.js storefront that pulls products live from **both Printful and Printify**,
checks out through **Stripe**, and automatically sends the paid order to whichever
provider makes that item for fulfillment.

## How it works

- `/shop` and `/` fetch products from both providers' APIs and merge them into one catalog.
- Adding to cart, the cart drawer, and checkout are all client-side (Zustand + localStorage), so nothing is lost on refresh.
- Checkout creates a Stripe Checkout Session. Stripe collects the shipping address.
- Once Stripe confirms payment (`checkout.session.completed` webhook), the app calls
  the Printful or Printify order API for each item, so production starts automatically —
  you never manually place print orders.

## 1. Set up your print providers

**Printful**
1. Create your store at printful.com and add your designs as *Sync Products* (Printful's dashboard, not this app).
2. Go to Settings → API → create a private API token.
3. Copy it into `PRINTFUL_API_KEY`. If the token has access to more than one store, also set `PRINTFUL_STORE_ID`.

**Printify**
1. Create your shop at printify.com, connect a "Manual Order / API" sales channel, and publish your designs as products.
2. Go to My Profile → Connections → generate a Personal Access Token.
3. Copy it into `PRINTIFY_API_KEY`.
4. Find your shop ID by calling `GET https://api.printify.com/v1/shops.json` with that token (or check the URL in the Printify dashboard), and set `PRINTIFY_SHOP_ID`.

Products only show up on the site once they're published in Printful/Printify — this app doesn't create products, it displays and sells what's already synced there.

## 2. Set up Stripe

1. Get your keys from dashboard.stripe.com/apikeys → set `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
2. Add a webhook endpoint pointing at `https://yourdomain.com/api/webhooks/stripe`, subscribed to `checkout.session.completed`.
3. Copy its signing secret into `STRIPE_WEBHOOK_SECRET`.
4. While developing locally, use the Stripe CLI instead: `stripe listen --forward-to localhost:3000/api/webhooks/stripe` (it prints a temporary webhook secret to use locally).

## 3. Local development

```bash
cp .env.local.example .env.local   # then fill in the values above
npm install
npm run dev
```

Visit `http://localhost:3000`.

## 4. Deploy (Vercel)

Same flow as OxSporties:

1. Push this folder to a new GitHub repo.
2. Import it in Vercel → New Project.
3. Add every variable from `.env.local.example` under Project Settings → Environment Variables (use your live Stripe keys for Production).
4. Deploy, then point your domain at it.
5. Update the Stripe webhook endpoint to your live domain, and update `NEXT_PUBLIC_SITE_URL`.

## Notes and next steps

- **Images**: configured for Printful's and Printify's CDN domains in `next.config.js`. If a provider changes their CDN host, add it there.
- **Shipping cost**: not yet added to the Stripe session — add a `shipping_options` array in `app/api/checkout/route.ts` once you've decided on flat-rate or provider-calculated shipping.
- **Multi-item orders per provider**: the webhook currently creates one fulfillment order per line item. If a customer buys two Printful items in one order, that's two separate Printful orders (two shipments). This is safe but not the cheapest option — batching same-provider lines into a single order is a good next iteration in `app/api/webhooks/stripe/route.ts`.
- **Design tokens** live in `tailwind.config.js` (colors) and `app/layout.tsx` (fonts: Cormorant Garamond for display, Inter for UI) — matches the Parsian Times navy/gold identity.
