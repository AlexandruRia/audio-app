
import Stripe from "stripe";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-03-25.dahlia",
});


export async function POST(req: Request) {
  try {
    console.log(process.env.STRIPE_SECRET_KEY!)
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Test Product",
            },
            unit_amount: 2000,
          },
          quantity: 1,
        },
      ],
    success_url: `${req.headers.get("origin")}/success`, 
    cancel_url: `${req.headers.get("origin")}/cancel`
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}