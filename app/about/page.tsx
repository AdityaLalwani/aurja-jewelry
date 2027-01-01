import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/app/components/homepage/SiteFooter";
import { site } from "@/lib/site";
import { tradeImages } from "@/lib/trade-images";
import { gjepcRegistration } from "@/lib/trade-content";

export const metadata: Metadata = {
  title: {
    absolute: "About AURJA | Diamond Jewelry Manufacturer in Surat",
  },
  description:
    "Learn about AURJA, a diamond jewelry manufacturer based at Surat Diamond Bourse, and its founder, trade services and registrations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <main className="flex-1">
        <header className="relative overflow-hidden border-b border-amber-900/10 bg-[#f2eade] text-stone-900">
          <div className="absolute -right-36 -top-32 h-[34rem] w-[34rem] rounded-full border border-amber-900/10" />
          <div className="absolute -right-20 -top-16 h-[27rem] w-[27rem] rounded-full border border-amber-900/10" />
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
              <div className="relative motion-safe:animate-fade-up">
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-amber-800">
                  <span className="h-px w-8 bg-amber-700/80" />
                  About AURJA
                </p>
                <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[1.05] text-stone-900 sm:text-7xl">
                  Rooted in Surat.
                  <span className="mt-2 block font-normal italic text-[#9b563d]">
                    Made for what&apos;s next.
                  </span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-stone-700">
                  AURJA is an independent diamond jewelry manufacturer at the
                  Surat Diamond Bourse. We work directly with jewelers,
                  showrooms and brands to turn a clear brief into a considered
                  collection.
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600">
                  From wholesale sourcing to OEM and private-label production,
                  each project is scoped around its own designs, materials,
                  samples and timeline.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/trade-catalogue"
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-stone-900 px-6 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-amber-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
                  >
                    Explore the trade catalogue
                  </Link>
                  <Link
                    href="/request-quote#quote-form"
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-stone-400 px-6 text-xs font-medium uppercase tracking-[0.16em] text-stone-800 transition-colors hover:border-amber-800 hover:text-amber-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
                  >
                    Start a conversation
                  </Link>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end">
                <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-amber-900/15" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-stone-300">
                  <Image
                    src={tradeImages.diamondRing}
                    alt="Diamond jewelry made by AURJA in Surat"
                    fill
                    priority
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-stone-950/5" />
                  <div className="absolute bottom-6 left-6 border-l border-amber-100/80 pl-4">
                    <p className="text-[0.65rem] font-medium uppercase tracking-[0.25em] text-amber-100">
                      Surat · India
                    </p>
                    <p className="mt-2 font-display text-2xl text-white">
                      Jewelry with intention
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="border-b border-stone-200 bg-[#f0e9df]">
          <ul className="mx-auto grid max-w-7xl gap-px px-5 py-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {[
              ["01", "Surat Diamond Bourse"],
              ["02", "Natural & lab-grown diamonds"],
              ["03", "9K, 10K, 14K & 18K gold"],
              ["04", "No fixed minimum order quantity"],
            ].map(([number, fact]) => (
              <li key={number} className="flex items-center gap-3 py-3 sm:px-3">
                <span className="font-display text-sm text-amber-800">
                  {number}
                </span>
                <span className="text-sm text-stone-700">{fact}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-amber-800">
                The AURJA approach
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium leading-tight text-stone-900 sm:text-5xl">
                A good partnership starts with clarity.
              </h2>
            </div>
            <div className="space-y-5 text-sm leading-7 text-stone-600 sm:text-base">
              <p>
                Founded in 2026 by Akshat Modi, AURJA gives trade buyers a
                direct manufacturing partner. We begin by understanding what
                you want to make, agree the details together, and keep
                decisions clear from brief through dispatch.
              </p>
              <p>
                We do not set a fixed minimum order quantity. Design scope,
                quantities, samples, pricing and timelines are reviewed for
                each requirement and confirmed before an order proceeds.
              </p>
              <Link
                href="/akshat-modi"
                className="inline-flex items-center gap-2 font-medium text-amber-900 underline decoration-amber-900/40 underline-offset-4 transition-colors hover:decoration-amber-900"
              >
                Meet founder Akshat Modi <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-amber-800">
                Made to work together
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium text-stone-900 sm:text-4xl">
                One brief. A considered way forward.
              </h2>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Start with your brief",
                  text: "Share references, product type, materials, quantities and the market you serve.",
                },
                {
                  number: "02",
                  title: "Agree the details",
                  text: "Review feasibility, samples, specifications, pricing and the production timeline together.",
                },
                {
                  number: "03",
                  title: "Move with clarity",
                  text: "Proceed on written approvals and order terms, with shipping arrangements agreed for the destination.",
                },
              ].map((step) => (
                <article
                  key={step.number}
                  className="rounded-2xl border border-stone-200 bg-cream p-6 sm:p-8"
                >
                  <p className="font-display text-xl text-amber-800">
                    {step.number}
                  </p>
                  <h3 className="mt-5 font-display text-xl font-medium text-stone-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-stone-600">
                    {step.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2">
          <div className="rounded-2xl bg-[#241714] p-7 text-white sm:p-9">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-amber-200">
              Our foundations
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium">
              Clear credentials. Clear declarations.
            </h2>
            <p className="mt-4 text-sm leading-7 text-stone-300">
              AURJA is GST-registered and Udyam/MSME-registered, and registered
              with GJEPC. Gold purity and diamond type are declared on the
              product certificate and invoice; destination-market hallmarking
              requirements are reviewed per order.
            </p>
            <p className="mt-5 border-t border-white/15 pt-5 text-xs leading-6 text-stone-400">
              GJEPC registration:{" "}
              <span className="text-amber-100">{gjepcRegistration}</span>
            </p>
            <Link
              href="/quality-certifications"
              className="mt-5 inline-block text-sm text-amber-100 underline decoration-amber-100/40 underline-offset-4 hover:decoration-amber-100"
            >
              Read about quality and certifications
            </Link>
          </div>
          <div className="flex flex-col justify-center rounded-2xl border border-stone-200 bg-white p-7 sm:p-9">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-amber-800">
              Let&apos;s begin
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium text-stone-900">
              Tell us what you&apos;re building.
            </h2>
            <p className="mt-4 text-sm leading-7 text-stone-600">
              Share a design, a product idea or a sourcing requirement. The
              AURJA team will review it with you and agree a practical next
              step.
            </p>
            <div className="mt-7 flex flex-wrap gap-5">
              <Link
                href="/request-quote#quote-form"
                className="text-sm font-medium text-amber-900 underline underline-offset-4"
              >
                Request a trade quote
              </Link>
              <a
                href={`https://wa.me/${site.contact.whatsapp}`}
                className="text-sm font-medium text-amber-900 underline underline-offset-4"
              >
                Contact AURJA on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
