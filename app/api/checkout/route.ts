import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { CartLine } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const { lines }: { lines: CartLine[] } = await req.json();
    if (!lines?.length) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL;

    // Fulfillment details are compact-encoded into metadata so the webhook
    // can create the Printful / Printify order once payment succeeds.
    const fulfillment = lines.map((l) => ({
      p: l.provider,
      pid: l.providerProductId,
      vid: l.variantId,
      q: l.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lines.map((l) => ({
        price_data: {
          currency: "gbp",
          unit_amount: Math.round(l.price * 100),
          product_data: {
            name: `${l.name} — ${l.variantName}`,
            images: l.image ? [l.image] : undefined,
          },
        },
        quantity: l.quantity,
      })),
      shipping_address_collection: {
        allowed_countries: ["GB", "US", "CA", "AU", "IE", "DE", "FR", "NL", "ES", "IT"],
      },
      metadata: {
        fulfillment: JSON.stringify(fulfillment).slice(0, 490),
      },
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/shop`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Could not start checkout" }, { status: 500 });
  }
}
