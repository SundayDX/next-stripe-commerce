import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ProductCard } from "@/components/ProductCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  formatPrice,
  getProduct,
  getRelatedProducts,
  products,
} from "@/lib/products";

type ProductPageProps = {
  params: Promise<{
    productId: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    productId: product.id,
  }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { productId } = await params;
  const product = getProduct(productId);

  if (!product) {
    return {};
  }

  return {
    title: `${product.name} | Forge Supply`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { productId } = await params;
  const product = getProduct(productId);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id);

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#1f2421]">
      <SiteHeader />

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.05fr_0.95fr] md:px-8 lg:px-10">
        <div className="grid gap-4">
          <div
            className="min-h-[460px] rounded-lg border border-[#ded8cf] bg-cover bg-center shadow-sm"
            style={{ backgroundImage: `url(${product.gallery[0]})` }}
          />
          <div className="grid grid-cols-2 gap-4">
            {product.gallery.slice(0, 2).map((image) => (
              <div
                className="aspect-[4/3] rounded-lg border border-[#ded8cf] bg-cover bg-center"
                key={image}
                style={{ backgroundImage: `url(${image})` }}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <Link
            className="mb-6 text-sm font-medium text-[#626963] transition hover:text-[#1f2421]"
            href="/#shop"
          >
            Back to catalog
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#eef2ec] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#4d554f]">
              {product.badge}
            </span>
            <span className="text-sm text-[#626963]">
              {product.rating.toFixed(1)} rating
            </span>
            <span className="text-sm text-[#626963]">
              {product.inventory} in stock
            </span>
          </div>

          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-normal">
            {product.name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-[#5a615b]">
            {product.details}
          </p>

          <div className="mt-7 flex flex-col gap-4 border-y border-[#ded8cf] py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-3xl font-semibold">{formatPrice(product.price)}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <AddToCartButton
                className="h-12 rounded-md bg-[#1f2421] px-6 text-sm font-semibold text-white transition hover:bg-[#3b403d]"
                productId={product.id}
              />
              <Link
                className="inline-flex h-12 items-center justify-center rounded-md border border-[#cfc7ba] bg-white px-6 text-sm font-semibold text-[#1f2421] transition hover:border-[#1f2421]"
                href="/cart"
              >
                View cart
              </Link>
            </div>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7c5d42]">
                Includes
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#626963]">
                {product.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#7c5d42]">
                Specs
              </h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#626963]">
                {product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 lg:px-10">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c5d42]">
              More from Forge
            </p>
            <h2 className="mt-2 text-3xl font-semibold">Pair it with</h2>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.id} product={relatedProduct} />
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
