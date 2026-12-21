import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/app/components/homepage/SiteFooter";
import { site } from "@/lib/site";
import { tradeImages } from "@/lib/trade-images";
import { founderBio, gjepcRegistration } from "@/lib/trade-content";

export const metadata: Metadata = {
  title: {
    absolute: "About AURJA | Diamond Jewellery Manufacturer in Surat",
  },
  description:
    "Learn about AURJA, a diamond jewellery manufacturer based at Surat Diamond Bourse, and its founder, trade services and registrations.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "About AURJA", item: `${site.url}/about` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <main className="flex-1">
        <header className="overflow-hidden border-b border-stone-200 bg-stone-950 text-white">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
            <nav aria-label="Breadcrumb" className="mb-8 text-xs text-stone-400">
              <Link href="/" className="transition-colors hover:text-amber-200">Home</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span aria-current="page" className="text-stone-200">About AURJA</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
              <div className="motion-safe:animate-fade-up">
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-amber-200">
                  <span className="h-px w-8 bg-amber-300/80" />
                  About AURJA
                </p>
                <h1 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-tight text-white sm:text-6xl">
                  A diamond jewellery manufacturer in Surat
                </h1>
                <p className="mt-6 max-w-3xl text-sm leading-7 text-stone-300 sm:text-base sm:leading-8">
                  {founderBio}
                </p>
                <Link
                  href="/request-quote"
                  className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-amber-100 px-6 text-xs font-medium uppercase tracking-[0.16em] text-stone-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  Discuss a requirement
                </Link>
              </div>
              <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end">
                <div className="absolute -inset-4 rounded-[2rem] border border-amber-100/15" />
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-stone-800">
                  <Image
                    src={tradeImages.necklaceModel}
                    alt="AURJA jewellery styled for a collection"
                    fill
                    priority
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 text-xs font-medium uppercase tracking-[0.22em] text-amber-100">
                    Surat · India · Trade
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-2xl bg-amber-50 p-7 ring-1 ring-amber-900/10 sm:p-9">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-amber-800">
                Registered business
              </p>
              <h2 className="mt-4 font-display text-2xl font-medium text-stone-900 sm:text-3xl">
                Business registrations
              </h2>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                AURJA is a GST-registered and Udyam/MSME-registered business
                based in Surat, India.
              </p>
              <p className="mt-4 border-t border-amber-900/10 pt-4 text-sm leading-7 text-stone-600">
                GJEPC registration:{" "}
                <span className="font-medium text-stone-900">
                  {gjepcRegistration}
                </span>
              </p>
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-stone-200 bg-white p-7 sm:p-9">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-amber-800">
                Work with our team
              </p>
              <h2 className="mt-3 font-display text-2xl font-medium text-stone-900 sm:text-3xl">
                From first conversation to a clear brief
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-600">
                Explore how AURJA works with jewellers, showrooms and jewellery
                brands on wholesale, private-label and OEM requirements.
              </p>
              <div className="mt-7 flex flex-wrap gap-5">
            <Link href="/akshat-modi" className="text-sm text-amber-900 underline underline-offset-4">
              Meet founder Akshat Modi
            </Link>
            <Link href="/wholesale" className="text-sm text-amber-900 underline underline-offset-4">
              B2B services for jewellers and brands
            </Link>
            <Link href="/request-quote" className="text-sm text-amber-900 underline underline-offset-4">
              Request a trade quote
            </Link>
            <a href={`https://wa.me/${site.contact.whatsapp}`} className="text-sm text-amber-900 underline underline-offset-4">
              Contact AURJA on WhatsApp
            </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
