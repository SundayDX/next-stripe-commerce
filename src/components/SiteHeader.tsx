"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export function SiteHeader() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-[#ded8cf] bg-[#faf8f4]/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 md:px-8 lg:px-10">
        <Link href="/" className="text-lg font-semibold tracking-normal text-[#1f2421]">
          Forge Supply
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#626963] md:flex">
          <Link className="transition hover:text-[#1f2421]" href="/#shop">
            Shop
          </Link>
          <Link className="transition hover:text-[#1f2421]" href="/#workflow">
            Workflow
          </Link>
          <Link className="transition hover:text-[#1f2421]" href="/checkout">
            Checkout
          </Link>
        </nav>
        <Link
          className="inline-flex h-10 items-center gap-2 rounded-md border border-[#cfc7ba] bg-white px-4 text-sm font-semibold text-[#1f2421] transition hover:border-[#1f2421]"
          href="/cart"
        >
          Cart
          <span
            className="grid h-5 min-w-5 place-items-center rounded-full bg-[#1f2421] px-1.5 text-xs text-white"
            suppressHydrationWarning
          >
            {itemCount}
          </span>
        </Link>
      </div>
    </header>
  );
}
