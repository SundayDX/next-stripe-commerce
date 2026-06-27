import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#ded8cf] bg-[#1f2421] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.4fr_1fr_1fr] md:px-8 lg:px-10">
        <div>
          <Link href="/" className="text-lg font-semibold">
            Forge Supply
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#cdd4cd]">
            Practical tools, materials, and bench upgrades for small studios,
            prototype shops, and independent makers.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Support</h2>
          <div className="mt-3 space-y-2 text-sm text-[#cdd4cd]">
            <p>Ships from California</p>
            <p>30-day returns</p>
            <p>Secure card payments</p>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Checkout</h2>
          <p className="mt-3 text-sm leading-6 text-[#cdd4cd]">
            Card fields are handled by Stripe Payment Element while the
            checkout stays on this domain.
          </p>
        </div>
      </div>
    </footer>
  );
}
