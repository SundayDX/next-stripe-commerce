import { CheckoutPageClient } from "@/app/checkout/CheckoutPageClient";
import { SiteHeader } from "@/components/SiteHeader";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export const metadata = {
  title: "Checkout | Forge Supply",
  description: "Complete your Forge Supply order with secure Stripe payments.",
};

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#1f2421]">
      <SiteHeader />
      <CheckoutPageClient />
    </main>
  );
}
