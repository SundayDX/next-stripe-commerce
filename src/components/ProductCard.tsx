import Link from "next/link";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-[#ded8cf] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/products/${product.id}`} className="block">
        <div
          className="aspect-[4/3] bg-cover bg-center transition duration-500 group-hover:scale-[1.02]"
          style={{ backgroundImage: `url(${product.image})` }}
        />
      </Link>
      <div className="p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7c5d42]">
            {product.category}
          </p>
          <span className="rounded-full bg-[#eef2ec] px-2.5 py-1 text-xs font-semibold text-[#4d554f]">
            {product.badge}
          </span>
        </div>
        <Link href={`/products/${product.id}`}>
          <h2 className="mt-3 text-xl font-semibold text-[#1f2421] transition group-hover:text-[#596246]">
            {product.name}
          </h2>
        </Link>
        <p className="mt-2 min-h-12 text-sm leading-6 text-[#626963]">
          {product.description}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <p className="text-lg font-semibold">{formatPrice(product.price)}</p>
          <AddToCartButton
            className="h-10 rounded-md bg-[#1f2421] px-4 text-sm font-semibold text-white transition hover:bg-[#3b403d]"
            productId={product.id}
          />
        </div>
      </div>
    </article>
  );
}
