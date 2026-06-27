"use client";

import Link from "next/link";
import { OrderSummary } from "@/components/OrderSummary";
import { useCart } from "@/components/CartProvider";
import { calculateCart, formatPrice } from "@/lib/products";

export function CartPageClient() {
  const { lines, setQuantity, removeItem } = useCart();
  const cart = calculateCart(lines);

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:px-8 lg:grid-cols-[1fr_390px] lg:px-10">
      <div>
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c5d42]">
            Cart
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-normal md:text-5xl">
            Review your order.
          </h1>
        </div>

        {cart.lines.length > 0 ? (
          <div className="divide-y divide-[#e6e0d8] rounded-lg border border-[#ded8cf] bg-white">
            {cart.lines.map((line) => (
              <div
                className="grid gap-4 p-4 sm:grid-cols-[112px_1fr_auto] sm:items-center"
                key={line.product.id}
              >
                <Link href={`/products/${line.product.id}`}>
                  <div
                    className="aspect-square rounded-md bg-cover bg-center"
                    style={{ backgroundImage: `url(${line.product.image})` }}
                  />
                </Link>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7c5d42]">
                    {line.product.category}
                  </p>
                  <Link href={`/products/${line.product.id}`}>
                    <h2 className="mt-1 text-xl font-semibold">
                      {line.product.name}
                    </h2>
                  </Link>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-[#626963]">
                    {line.product.description}
                  </p>
                  <button
                    className="mt-3 text-sm font-semibold text-[#7c342f] transition hover:text-[#1f2421]"
                    onClick={() => removeItem(line.product.id)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <label className="flex items-center gap-2 text-sm text-[#626963]">
                    Qty
                    <select
                      className="h-10 rounded-md border border-[#d9d4cc] bg-white px-3 text-sm font-medium text-[#1f2421] outline-none transition focus:border-[#1f2421]"
                      onChange={(event) =>
                        setQuantity(line.product.id, Number(event.target.value))
                      }
                      value={line.quantity}
                    >
                      {Array.from({ length: 10 }, (_, index) => index + 1).map(
                        (quantity) => (
                          <option key={quantity} value={quantity}>
                            {quantity}
                          </option>
                        ),
                      )}
                    </select>
                  </label>
                  <p className="text-lg font-semibold">
                    {formatPrice(line.subtotal)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-[#ded8cf] bg-white p-8">
            <h2 className="text-2xl font-semibold">Your cart is empty.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#626963]">
              Add a kit, material, or bench upgrade from the catalog before
              continuing to checkout.
            </p>
            <Link
              className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-[#1f2421] px-5 text-sm font-semibold text-white transition hover:bg-[#3b403d]"
              href="/#shop"
            >
              Shop catalog
            </Link>
          </div>
        )}
      </div>

      <OrderSummary lines={lines} showCheckoutLink />
    </section>
  );
}
