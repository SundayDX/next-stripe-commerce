"use client";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useEffect, useMemo, useState } from "react";
import type { CartLineInput } from "@/lib/products";
import { CheckoutForm } from "./CheckoutForm";

type CheckoutShellProps = {
  amount: string;
  lines: CartLineInput[];
};

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

export function CheckoutShell({ amount, lines }: CheckoutShellProps) {
  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState("");
  const [stripeReady, setStripeReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function createIntent() {
      try {
        const response = await fetch("/api/create-payment-intent", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ lines }),
        });

        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.error ?? "Could not initialize checkout.");
        }

        if (isMounted) {
          setClientSecret(payload.clientSecret);
        }
      } catch (checkoutError) {
        if (isMounted) {
          setError(
            checkoutError instanceof Error
              ? checkoutError.message
              : "Could not initialize checkout.",
          );
        }
      }
    }

    createIntent();

    if (stripePromise) {
      stripePromise
        .then((stripe) => {
          if (isMounted) {
            setStripeReady(Boolean(stripe));
          }
        })
        .catch(() => {
          if (isMounted) {
            setError(
              "Stripe.js could not be loaded from js.stripe.com. Open https://js.stripe.com/v3 in this browser, or test from another browser/network.",
            );
          }
        });
    }

    return () => {
      isMounted = false;
    };
  }, [lines]);

  const options = useMemo(
    () => ({
      clientSecret,
      appearance: {
        theme: "stripe" as const,
        variables: {
          colorPrimary: "#1f2421",
          colorBackground: "#ffffff",
          colorText: "#1f2421",
          colorDanger: "#b42318",
          borderRadius: "8px",
          fontFamily: "Inter, system-ui, sans-serif",
        },
      },
    }),
    [clientSecret],
  );

  if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
    return (
      <MissingConfig message="Add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY to .env.local to load Stripe.js." />
    );
  }

  if (!stripePromise) {
    return <MissingConfig message="Stripe.js could not be initialized." />;
  }

  if (error) {
    return <MissingConfig message={error} />;
  }

  if (!clientSecret || !stripeReady) {
    return (
      <div className="rounded-lg border border-[#d9d4cc] bg-white p-6 text-sm text-[#626963]">
        Preparing secure checkout for {amount}...
      </div>
    );
  }

  return (
    <Elements options={options} stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}

function MissingConfig({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900">
      {message}
    </div>
  );
}
