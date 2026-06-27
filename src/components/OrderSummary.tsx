import Link from "next/link";
import { calculateCart, formatPrice, type CartLineInput } from "@/lib/products";

type OrderSummaryProps = {
  lines: CartLineInput[];
  showCheckoutLink?: boolean;
};

export function OrderSummary({ lines, showCheckoutLink = false }: OrderSummaryProps) {
  const cart = calculateCart(lines);

  return (
    <aside className="h-fit rounded-lg border border-[#ded8cf] bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">Order summary</h2>
        <span className="text-sm text-[#626963]">{cart.lines.length} items</span>
      </div>

      {cart.lines.length > 0 ? (
        <div className="mt-5 space-y-4">
          {cart.lines.map((line) => (
            <div className="flex gap-4" key={line.product.id}>
              <div
                className="h-20 w-20 shrink-0 rounded-md bg-cover bg-center"
                style={{ backgroundImage: `url(${line.product.image})` }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium leading-5">{line.product.name}</p>
                  <p className="font-semibold">{formatPrice(line.subtotal)}</p>
                </div>
                <p className="mt-1 text-sm text-[#626963]">Qty {line.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-5 rounded-md bg-[#f7f4ef] px-4 py-3 text-sm text-[#626963]">
          Your cart is empty.
        </p>
      )}

      <dl className="mt-6 space-y-3 border-t border-[#e6e0d8] pt-5 text-sm">
        <div className="flex justify-between">
          <dt className="text-[#626963]">Subtotal</dt>
          <dd className="font-medium">{formatPrice(cart.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#626963]">Estimated tax</dt>
          <dd className="font-medium">{formatPrice(cart.estimatedTax)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-[#626963]">Shipping</dt>
          <dd className="font-medium">
            {cart.shipping === 0 ? "Free" : formatPrice(cart.shipping)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-[#e6e0d8] pt-4 text-base">
          <dt className="font-semibold">Total</dt>
          <dd className="font-semibold">{formatPrice(cart.total)}</dd>
        </div>
      </dl>

      {showCheckoutLink ? (
        <Link
          className="mt-5 flex h-12 w-full items-center justify-center rounded-md bg-[#1f2421] px-5 text-sm font-semibold text-white transition hover:bg-[#3b403d] aria-disabled:pointer-events-none aria-disabled:bg-[#9ba19b]"
          href={cart.lines.length > 0 ? "/checkout" : "/"}
          aria-disabled={cart.lines.length === 0}
        >
          Continue to checkout
        </Link>
      ) : null}

      <p className="mt-5 rounded-md bg-[#eef2ec] px-4 py-3 text-sm leading-6 text-[#4d554f]">
        Free shipping over {formatPrice(20000)}. Secure payment fields are
        provided by Stripe.
      </p>
    </aside>
  );
}
