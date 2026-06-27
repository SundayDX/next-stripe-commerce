import { CartPageClient } from "@/app/cart/CartPageClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata = {
  title: "Cart | Forge Supply",
  description: "Review your Forge Supply cart before checkout.",
};

export default function CartPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#1f2421]">
      <SiteHeader />
      <CartPageClient />
      <SiteFooter />
    </main>
  );
}
