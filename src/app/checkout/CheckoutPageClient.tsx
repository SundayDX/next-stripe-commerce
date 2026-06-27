"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { OrderSummary } from "@/components/OrderSummary";
import { calculateCart, formatPrice, recommendedCart } from "@/lib/products";
import { CheckoutShell } from "./CheckoutShell";

export function CheckoutPageClient() {
  const { hydrateCart, lines } = useCart();
  const activeLines = lines;
  const cart = calculateCart(activeLines);

  if (activeLines.length === 0) {
    return (
      <section className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <div className="rounded-lg border border-[#ded8cf] bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c5d42]">
            Checkout
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-normal">
            Your cart is empty.
          </h1>
          <p className="mt-4 text-sm leading-6 text-[#626963]">
            Add products from the catalog before checkout, or load the
            recommended starter order for a quick payment test.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex h-11 items-center justify-center rounded-md border border-[#cfc7ba] bg-white px-5 text-sm font-semibold text-[#1f2421] transition hover:border-[#1f2421]"
              href="/#shop"
            >
              Shop catalog
            </Link>
            <button
              className="inline-flex h-11 items-center justify-center rounded-md bg-[#1f2421] px-5 text-sm font-semibold text-white transition hover:bg-[#3b403d]"
              onClick={() => hydrateCart(recommendedCart)}
              type="button"
            >
              Load starter order
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:px-8 lg:grid-cols-[1fr_420px]">
      <div>
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#d8d0c3] pb-5">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c5d42]">
              Checkout
            </p>
            <h1 className="mt-2 text-4xl font-semibold tracking-normal md:text-5xl">
              Finish your order.
            </h1>
          </div>
          <Link
            className="hidden text-sm font-medium text-[#626963] transition hover:text-[#1f2421] sm:block"
            href="/cart"
          >
            Edit cart
          </Link>
        </div>

        <div className="rounded-lg border border-[#ded8cf] bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold">Contact and shipping</h2>
            <span className="text-sm text-[#626963]">Demo information</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Email</span>
              <input
                className="h-12 w-full rounded-md border border-[#d9d4cc] bg-white px-4 text-sm outline-none transition focus:border-[#1f2421]"
                defaultValue="customer@example.com"
                type="email"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Full name</span>
              <input
                className="h-12 w-full rounded-md border border-[#d9d4cc] bg-white px-4 text-sm outline-none transition focus:border-[#1f2421]"
                defaultValue="Demo Customer"
                type="text"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-2 block text-sm font-medium">
                Shipping address
              </span>
              <input
                className="h-12 w-full rounded-md border border-[#d9d4cc] bg-white px-4 text-sm outline-none transition focus:border-[#1f2421]"
                defaultValue="123 Market Street, San Francisco, CA"
                type="text"
              />
            </label>
          </div>
        </div>

        <div className="mt-6">
          <CheckoutShell amount={formatPrice(cart.total)} lines={activeLines} />
        </div>

        <div className="mt-6 grid gap-3 text-sm text-[#626963] sm:grid-cols-3">
          <p className="rounded-md border border-[#ded8cf] bg-white px-4 py-3">
            SSL protected checkout
          </p>
          <p className="rounded-md border border-[#ded8cf] bg-white px-4 py-3">
            Cards handled by Stripe
          </p>
          <p className="rounded-md border border-[#ded8cf] bg-white px-4 py-3">
            No forced 3DS by default
          </p>
        </div>
      </div>

      <OrderSummary lines={activeLines} />
    </section>
  );
}
