import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

type SuccessPageProps = {
  searchParams: Promise<{
    payment_intent?: string;
    redirect_status?: string;
  }>;
};

export const metadata = {
  title: "Order received | Forge Supply",
  description: "Your Forge Supply order has been received.",
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const isPaid = params.redirect_status === "succeeded";
  const orderReference = params.payment_intent?.slice(-8).toUpperCase() ?? "PENDING";

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#1f2421]">
      <SiteHeader />
      <section className="mx-auto flex min-h-[calc(100vh-64px)] max-w-4xl items-center px-5 py-12 md:px-8">
        <div className="w-full rounded-lg border border-[#ded8cf] bg-white p-8 shadow-sm md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7c5d42]">
            Order received
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-normal md:text-5xl">
            {isPaid ? "Payment submitted." : "Order status is pending."}
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-[#5a615b]">
            We received the checkout result and will confirm the final payment
            status from the Stripe webhook before fulfillment.
          </p>

          <div className="mt-8 grid gap-4 border-y border-[#e6e0d8] py-6 sm:grid-cols-3">
            <div>
              <p className="text-sm text-[#626963]">Reference</p>
              <p className="mt-1 font-semibold">{orderReference}</p>
            </div>
            <div>
              <p className="text-sm text-[#626963]">Status</p>
              <p className="mt-1 font-semibold">
                {isPaid ? "Submitted" : "Pending confirmation"}
              </p>
            </div>
            <div>
              <p className="text-sm text-[#626963]">Next step</p>
              <p className="mt-1 font-semibold">Email receipt</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex h-11 items-center justify-center rounded-md bg-[#1f2421] px-5 text-sm font-semibold text-white transition hover:bg-[#3b403d]"
              href="/"
            >
              Back to storefront
            </Link>
            <Link
              className="inline-flex h-11 items-center justify-center rounded-md border border-[#cfc7ba] bg-white px-5 text-sm font-semibold text-[#1f2421] transition hover:border-[#1f2421]"
              href="/#shop"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
