import { NextResponse } from "next/server";
import { calculateCart, type CartLineInput } from "@/lib/products";
import { getStripe } from "@/lib/stripe";

type CreatePaymentIntentBody = {
  lines?: CartLineInput[];
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreatePaymentIntentBody;

    if (!body.lines?.length) {
      return NextResponse.json(
        { error: "Cart lines are required." },
        { status: 400 },
      );
    }

    const cart = calculateCart(body.lines);
    const stripe = getStripe();
    const cartSignature = cart.lines
      .map((line) => `${line.product.id}:${line.quantity}`)
      .join(",");

    const paymentIntent = await stripe.paymentIntents.create({
      amount: cart.total,
      currency: cart.currency,
      automatic_payment_methods: {
        enabled: true,
      },
      payment_method_options: {
        card: {
          request_three_d_secure: "automatic",
        },
      },
      metadata: {
        cart: cartSignature,
        source: "next-stripe-commerce",
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      amount: cart.total,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to create payment.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
