import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/app/components/homepage/SiteFooter";
import { tradeServices } from "@/app/components/homepage/TradeServicesSection";

export const metadata: Metadata = {
  title: { absolute: "Jewelry Trade Services | AURJA" },
  description:
    "Explore AURJA's wholesale, manufacturing, private-label, custom jewelry, manufacturing process and export services for trade buyers.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <main className="flex-1 bg-cream">
        <header className="bg-stone-950 px-5 py-14 text-white sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-amber-200">
              For jewelers and brands
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-tight sm:text-6xl">
              Trade services, shaped around your brief
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-stone-300 sm:text-base">
              Explore the ways AURJA can support your jewelry business, from
              wholesale sourcing to custom development and international orders.
            </p>
          </div>
        </header>
        <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tradeServices.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-amber-700/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/60"
                >
                  <span className="text-xs font-medium tracking-[0.18em] text-amber-800">
                    {service.number}
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-medium text-stone-900">
                    {service.title}
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-6 text-stone-600">
                    {service.description}
                  </p>
                  <span className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-stone-800 group-hover:text-amber-900">
                    Explore service <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
