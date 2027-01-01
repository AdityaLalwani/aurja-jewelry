import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/app/components/homepage/SiteFooter";
import { site } from "@/lib/site";
import { founderBio } from "@/lib/trade-content";

export const metadata: Metadata = {
  title: { absolute: "Akshat Modi | Founder and Director of AURJA" },
  description:
    "Meet Akshat Modi, Founder and Director of AURJA, a diamond jewelry manufacturer based at Surat Diamond Bourse in India.",
  alternates: { canonical: "/akshat-modi" },
};

export default function AkshatModiPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Akshat Modi",
    jobTitle: "Founder and Director",
    worksFor: { "@type": "Organization", name: site.name, url: site.url },
    url: `${site.url}/akshat-modi`,
    sameAs: [`https://instagram.com/${site.instagram}`],
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "About AURJA", item: `${site.url}/about` },
      { "@type": "ListItem", position: 3, name: "Akshat Modi", item: `${site.url}/akshat-modi` },
    ],
  };

  return (
    <>
      <JsonLd data={[personSchema, breadcrumbSchema]} />
      <main className="flex-1">
        <header className="overflow-hidden border-b border-stone-200 bg-stone-950 text-white">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
            <nav aria-label="Breadcrumb" className="mb-8 text-xs text-stone-400">
              <Link href="/" className="transition-colors hover:text-amber-200">Home</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <Link href="/about" className="transition-colors hover:text-amber-200">About AURJA</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span aria-current="page" className="text-stone-200">Akshat Modi</span>
            </nav>
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.72fr] lg:gap-16">
              <div className="motion-safe:animate-fade-up">
                <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-amber-200">
                  <span className="h-px w-8 bg-amber-300/80" />
                  Founder and Director
                </p>
                <h1 className="mt-5 font-display text-4xl font-medium text-white sm:text-6xl">
                  Akshat Modi
                </h1>
                <p className="mt-6 max-w-3xl text-sm leading-7 text-stone-300 sm:text-base sm:leading-8">
                  {founderBio}
                </p>
                <Link
                  href="/request-quote#quote-form"
                  className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-amber-100 px-6 text-xs font-medium uppercase tracking-[0.16em] text-stone-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                >
                  Connect with AURJA
                </Link>
              </div>
              <div className="relative mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
                <div className="absolute -inset-4 rounded-[2rem] border border-amber-100/15" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-stone-800">
                  <Image
                    src="/team/akshat-optimized.jpg"
                    alt="Akshat Modi, Founder and Director of AURJA"
                    fill
                    priority
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/65 via-transparent to-transparent" />
                  <p className="absolute bottom-5 left-5 text-xs font-medium uppercase tracking-[0.22em] text-amber-100">
                    AURJA · Surat, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>
        <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
          <h2 className="font-display text-2xl font-medium text-stone-900">
            Connect with AURJA
          </h2>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Surat Diamond Bourse, Surat, Gujarat, India
          </p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm">
            <a href={`https://wa.me/${site.contact.whatsapp}`} className="text-amber-900 underline underline-offset-4">
              WhatsApp
            </a>
            <a href={`mailto:${site.contact.email}`} className="text-amber-900 underline underline-offset-4">
              Email
            </a>
            <a href={`https://instagram.com/${site.instagram}`} className="text-amber-900 underline underline-offset-4">
              Instagram
            </a>
            <Link href="/request-quote#quote-form" className="text-amber-900 underline underline-offset-4">
              Request a trade quote
            </Link>
            <a href={site.contact.mapsUrl} className="text-amber-900 underline underline-offset-4">
              Surat Diamond Bourse location
            </a>
          </div>
          <Link href="/about" className="mt-8 inline-block text-sm text-amber-900 underline underline-offset-4">
            About AURJA
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
