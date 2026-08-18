import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { createPrintfulOrder } from "@/lib/printful";
import { createPrintifyOrder } from "@/lib/printify";
import Stripe from "stripe";

export const runtime = "nodejs";

interface FulfillmentLine {
  p: "printful" | "printify";
  pid: string;
  vid: string;
  q: number;
}

export async function POST(req: Request) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;

  let event: Stripe.Event;
  try {
    if (!signature || !secret) throw new Error("Missing webhook signature/secret");
    event = stripe.webhooks.constructEvent(body, signature, secret);
  } catch (err) {
    console.error("Webhook signature verification failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const fullSession = await stripe.checkout.sessions.retrieve(session.id, {
      expand: ["customer_details"],
    });

    const shipping = (fullSession as any).shipping_details ?? fullSession.customer_details;
    const address = shipping?.address;
    const name = shipping?.name || "Customer";
    const email = fullSession.customer_details?.email || "";

    const fulfillment: FulfillmentLine[] = JSON.parse(
      fullSession.metadata?.fulfillment || "[]"
    );

    for (const line of fulfillment) {
      try {
        if (line.p === "printful" && address) {
          await createPrintfulOrder({
            variantId: line.vid,
            quantity: line.q,
            recipient: {
              name,
              address1: address.line1 || "",
              city: address.city || "",
              country_code: address.country || "GB",
              zip: address.postal_code || "",
              state_code: address.state || undefined,
              email,
            },
          });
        } else if (line.p === "printify" && address) {
          const [firstName, ...rest] = name.split(" ");
          await createPrintifyOrder({
            productId: line.pid,
            variantId: line.vid,
            quantity: line.q,
            recipient: {
              first_name: firstName || name,
              last_name: rest.join(" ") || "-",
              email,
              address1: address.line1 || "",
              city: address.city || "",
              country: address.country || "GB",
              zip: address.postal_code || "",
              region: address.state || undefined,
            },
          });
        }
      } catch (err) {
        // Log and continue so one failed line doesn't block the rest of the order.
        console.error(`Fulfillment failed for ${line.p}:${line.pid}`, err);
      }
    }
  }

  return NextResponse.json({ received: true });
}
