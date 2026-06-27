"use client";

import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { FormEvent, useState } from "react";

export function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    const result = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/order/success`,
      },
    });

    if (result.error) {
      setMessage(result.error.message ?? "Payment could not be completed.");
      setIsSubmitting(false);
      return;
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold">Payment</h2>
        <p className="mt-1 text-sm text-[#626963]">
          Enter card details below. Stripe securely handles the payment fields.
        </p>
      </div>

      <div className="rounded-lg border border-[#d9d4cc] bg-white p-4">
        <PaymentElement
          options={{
            layout: "tabs",
          }}
        />
      </div>

      {message ? (
        <p className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {message}
        </p>
      ) : null}

      <button
        className="h-12 w-full rounded-md bg-[#1f2421] px-5 text-sm font-semibold text-white transition hover:bg-[#3b403d] disabled:cursor-not-allowed disabled:bg-[#9ba19b]"
        disabled={!stripe || !elements || isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Processing..." : "Place order"}
      </button>
    </form>
  );
}
