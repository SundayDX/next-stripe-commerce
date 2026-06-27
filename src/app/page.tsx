import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { formatPrice, productCategories, products } from "@/lib/products";

const featuredProduct = products[0];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#1f2421]">
      <SiteHeader />

      <section className="mx-auto grid min-h-[calc(100vh-64px)] max-w-7xl gap-10 px-5 py-8 md:grid-cols-[1.02fr_0.98fr] md:px-8 lg:px-10">
        <div className="flex flex-col justify-center py-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c5d42]">
            Small studio supply
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-normal text-[#171b18] md:text-7xl">
            Better tools for cleaner small-batch work.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#5a615b]">
            Shop calibrated kits, finishing tools, workwear, and bench upgrades
            selected for prototype studios and independent production teams.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex h-12 items-center justify-center rounded-md bg-[#1f2421] px-6 text-sm font-semibold text-white transition hover:bg-[#3b403d]"
              href="#shop"
            >
              Shop products
            </Link>
            <Link
              className="inline-flex h-12 items-center justify-center rounded-md border border-[#cfc7ba] bg-white px-6 text-sm font-semibold text-[#1f2421] transition hover:border-[#1f2421]"
              href={`/products/${featuredProduct.id}`}
            >
              View featured kit
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="border-t border-[#d8d0c3] pt-4">
              <p className="text-2xl font-semibold">{products.length}</p>
              <p className="mt-1 text-sm text-[#6a706b]">Studio essentials</p>
            </div>
            <div className="border-t border-[#d8d0c3] pt-4">
              <p className="text-2xl font-semibold">1-2 days</p>
              <p className="mt-1 text-sm text-[#6a706b]">Typical dispatch</p>
            </div>
            <div className="border-t border-[#d8d0c3] pt-4">
              <p className="text-2xl font-semibold">{formatPrice(20000)}</p>
              <p className="mt-1 text-sm text-[#6a706b]">Free shipping mark</p>
            </div>
          </div>
        </div>

        <div className="grid content-center gap-4 pb-6 md:pb-0">
          <Link
            className="group block overflow-hidden rounded-lg border border-[#ded8cf] bg-white shadow-sm"
            href={`/products/${featuredProduct.id}`}
          >
            <div
              className="min-h-[440px] bg-cover bg-center transition duration-500 group-hover:scale-[1.02]"
              style={{ backgroundImage: `url(${featuredProduct.image})` }}
            />
            <div className="grid gap-5 p-5 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7c5d42]">
                  Featured
                </p>
                <h2 className="mt-2 text-2xl font-semibold">
                  {featuredProduct.name}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#626963]">
                  {featuredProduct.description}
                </p>
              </div>
              <p className="text-xl font-semibold">
                {formatPrice(featuredProduct.price)}
              </p>
            </div>
          </Link>
        </div>
      </section>

      <section className="border-y border-[#ded8cf] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3 px-5 py-5 md:px-8 lg:px-10">
          {productCategories.map((category) => (
            <a
              className="rounded-full border border-[#d8d0c3] px-4 py-2 text-sm font-medium text-[#4d554f] transition hover:border-[#1f2421] hover:text-[#1f2421]"
              href="#shop"
              key={category}
            >
              {category}
            </a>
          ))}
        </div>
      </section>

      <section
        className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:px-10"
        id="shop"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c5d42]">
              Catalog
            </p>
            <h2 className="mt-2 text-4xl font-semibold tracking-normal">
              Built for daily bench work.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#626963]">
            Every product below can be added to the local cart and checked out
            through the branded Stripe Payment Element flow.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-[#eef2ec]" id="workflow">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-3 md:px-8 lg:px-10">
          {[
            ["Curated kits", "Focused SKUs for finishing, calibration, storage, and small-run production."],
            ["Server totals", "Cart totals are recalculated on the server before a Stripe PaymentIntent is created."],
            ["Branded checkout", "Customers stay on your domain while Stripe securely hosts the sensitive payment fields."],
          ].map(([title, copy]) => (
            <div className="border-t border-[#c9d1c8] pt-5" key={title}>
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-[#4d554f]">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
