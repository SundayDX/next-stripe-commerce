"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";

type AddToCartButtonProps = {
  productId: string;
  quantity?: number;
  className?: string;
  label?: string;
};

export function AddToCartButton({
  productId,
  quantity = 1,
  className,
  label = "Add to cart",
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem(productId, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      className={
        className ??
        "h-11 rounded-md bg-[#1f2421] px-5 text-sm font-semibold text-white transition hover:bg-[#3b403d]"
      }
      onClick={handleClick}
      type="button"
    >
      {added ? "Added" : label}
    </button>
  );
}
