import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { normalizeImageSource } from "@/lib/imagekit";
import { site } from "@/lib/site";
import { tradeImages } from "@/lib/trade-images";
import {
  tradePages,
  type TradePageSlug,
} from "@/lib/trade-content";
import { SiteFooter } from "@/app/components/homepage/SiteFooter";

const TRADE_PAGE_IMAGES: Record<TradePageSlug, string> = {
  wholesale: tradeImages.tennisBracelet,
  manufacturing: tradeImages.diamondRing,
  "private-label": tradeImages.diamondStudsRed,
  "custom-jewellery-manufacturing": tradeImages.diamondStudsNeutral,
  "manufacturing-process": tradeImages.braceletWorn,
  export: tradeImages.necklaceModel,
  "trade-catalogue": tradeImages.diamondStudsNeutral,
  "quality-certifications": tradeImages.diamondRing,
  "request-quote": tradeImages.necklaceModel,
  "become-a-partner": tradeImages.tennisBracelet,
  "case-studies": tradeImages.braceletWorn,
};

const TRADE_FACTS = [
  "Based in Surat, India",
  "Natural & lab-grown diamonds",
  "9K, 10K, 14K & 18K gold",
  "No fixed minimum order quantity",
];

export function TradePageShell({
  slug,
  children,
}: {
  slug: TradePageSlug;
  children?: ReactNode;
}) {
  const page = tradePages[slug];
  const isQuotePage = slug === "request-quote";
  const isCataloguePage = slug === "trade-catalogue";
  const whatsappHref = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
    "Hello AURJA, I am enquiring about B2B jewelry manufacturing.",
  )}`;

  return (
    <>
      <main className="flex-1">
        <header
          className={`relative overflow-hidden ${
            isQuotePage
              ? "bg-[#f3eee4] text-stone-900"
              : isCataloguePage
                ? "bg-[#264c43] text-white"
                : "bg-stone-950 text-white"
          }`}
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -left-48 top-20 h-96 w-96 rounded-full border ${
              isQuotePage ? "border-amber-900/10" : "border-amber-100/10"
            }`}
          />
          <div
            className={`mx-auto px-5 sm:px-8 ${
              isQuotePage
                ? "max-w-5xl pb-6 pt-9 sm:pb-8 sm:pt-11"
                : "max-w-7xl pb-9 pt-10 sm:pb-12 sm:pt-14"
            }`}
          >
            <div
              className={`grid items-center gap-10 ${
                isQuotePage ? "" : "lg:grid-cols-[1.02fr_0.98fr] lg:gap-16"
              }`}
            >
              <div className="motion-safe:animate-fade-up">
                <p
                  className={`flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] ${
                    isQuotePage ? "text-amber-800" : "text-amber-200"
                  }`}
                >
                  <span
                    className={`h-px w-8 ${
                      isQuotePage ? "bg-amber-700" : "bg-amber-300/80"
                    }`}
                  />
                  {page.eyebrow}
                </p>
                <h1
                  className={`mt-5 max-w-3xl font-display font-medium leading-[1.05] tracking-tight ${
                    isQuotePage ? "text-stone-900" : "text-white"
                  } ${
                    slug === "wholesale"
                      ? "text-3xl sm:text-4xl lg:text-5xl"
                      : "text-4xl sm:text-5xl lg:text-6xl"
                  }`}
                >
                  {page.heading}
                </h1>
                <p
                  className={`mt-6 max-w-2xl text-sm leading-7 sm:text-base sm:leading-8 ${
                    isQuotePage ? "text-stone-600" : "text-stone-300"
                  }`}
                >
                  {page.intro}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {!isQuotePage ? (
                    <Link
                      href="/request-quote#quote-form"
                      className="inline-flex min-h-12 items-center justify-center rounded-full bg-amber-100 px-6 text-xs font-medium uppercase tracking-[0.16em] text-stone-950 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
                    >
                      Request a quote
                    </Link>
                  ) : null}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-12 items-center justify-center rounded-full border px-6 text-xs font-medium uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 ${
                      isQuotePage
                        ? "border-stone-400 text-stone-700 hover:border-amber-800 hover:text-amber-900 focus-visible:ring-amber-700"
                        : "border-white/30 text-white hover:border-amber-200 hover:text-amber-100 focus-visible:ring-amber-200"
                    }`}
                  >
                    WhatsApp AURJA
                  </a>
                </div>
              </div>

              {!isQuotePage ? (
                <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:justify-self-end">
                   <div className="absolute -inset-4 rounded-[2rem] border border-amber-100/15 sm:-inset-6" />
                   <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-stone-800 shadow-2xl shadow-black/30">
                     <Image
                       src={TRADE_PAGE_IMAGES[slug]}
                       alt={`AURJA jewelry design detail for ${page.eyebrow.toLowerCase()}`}
                       fill
                       loading="eager"
                       sizes="(min-width: 1024px) 48vw, 100vw"
                       className="object-cover transition-transform duration-700 motion-safe:hover:scale-105"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-stone-950/10" />
                     <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                       <div>
                         <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-amber-200">
                           AURJA · SURAT, INDIA
                         </p>
                         <p className="mt-2 font-display text-xl text-white sm:text-2xl">
                           Jewelry made for your brief
                         </p>
                       </div>
                       <span
                         aria-hidden="true"
                         className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 text-amber-100"
                       >
                         <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                           <path
                             d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z"
                             stroke="currentColor"
                             strokeWidth="1.2"
                           />
                         </svg>
                       </span>
                     </div>
                   </div>
                   <div className="absolute -bottom-5 right-5 hidden rounded-full border border-stone-700 bg-stone-900/95 px-5 py-3 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-stone-200 shadow-xl sm:block">
                     Design · Develop · Deliver
                   </div>
                 </div>
               ) : null}
            </div>
          </div>
        </header>

        <section className="border-b border-stone-200 bg-cream">
          <ul className="mx-auto grid max-w-7xl gap-px px-5 py-3 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            {TRADE_FACTS.map((fact, index) => (
              <li
                key={fact}
                style={{ animationDelay: `${index * 90}ms` }}
                className="flex items-center gap-3 py-3 text-sm text-stone-700 motion-safe:animate-fade-up sm:px-4"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-amber-700/30 text-amber-800"
                >
                  <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path
                      d="m4 10 4 4 8-8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                {fact}
              </li>
            ))}
          </ul>
        </section>

        <div
          className={`mx-auto grid ${
            isQuotePage
              ? "max-w-5xl gap-5 px-5 py-6 sm:px-8 sm:py-8"
              : "max-w-7xl gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12"
          }`}
        >
          <div className="divide-y divide-stone-200">
            {page.sections.map((section, index) => (
              <section
                key={section.heading}
                style={{ animationDelay: `${index * 100}ms` }}
                className="py-6 first:pt-0 last:pb-0 motion-safe:animate-fade-up sm:py-8"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-50 text-xs font-medium tracking-wide text-amber-800 ring-1 ring-amber-700/15">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-medium text-stone-900 sm:text-3xl">
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-4 text-sm leading-7 text-stone-600 sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets ? (
                      <ul className="mt-5 space-y-3 text-sm leading-7 text-stone-600 sm:text-base">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-amber-700"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </section>
            ))}
          </div>

          {!isQuotePage ? (
            <aside className="h-fit self-start rounded-2xl bg-stone-950 p-6 text-white shadow-xl shadow-stone-900/10">
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-amber-200">
                Your next collection
              </p>
              <h2 className="mt-4 font-display text-2xl leading-tight">
                Let&apos;s shape the brief together.
              </h2>
              <p className="mt-4 text-sm leading-6 text-stone-300">
                Share your designs, materials, quantities and target market. Our
                team can review the requirement with you.
              </p>
              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="text-xs leading-5 text-stone-400">
                  Specifications, samples, pricing and timelines are agreed for
                  each requirement.
                </p>
              </div>
            </aside>
          ) : null}

          {children ? (
            <div
              className={
                isQuotePage ? "col-span-full" : "lg:col-span-2"
              }
            >
              {children}
            </div>
          ) : null}

          <nav
            aria-label="Related trade pages"
            className={
              isQuotePage ? "col-span-full" : "lg:col-span-2"
            }
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-stone-200 pt-8">
              <div>
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-amber-800">
                  Keep exploring
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-stone-900">
                  Explore trade services
                </h2>
              </div>
              <ul className="flex flex-wrap gap-2">
              {page.related.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-10 items-center rounded-full border border-stone-300 bg-white px-4 text-xs font-medium text-stone-700 transition-colors hover:border-amber-700 hover:text-amber-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              </ul>
            </div>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export function TradeProductGrid({
  products,
}: {
  products: Array<{
    sku: string;
    name: string;
    slug: string;
    images: string[];
    category: string;
  }>;
}) {
  if (products.length === 0) {
    return (
      <p className="mt-8 rounded-2xl border border-dashed border-stone-300 px-6 py-10 text-center text-sm leading-6 text-stone-600">
        No published designs are currently listed in the trade catalogue. Ask
        AURJA about a specific requirement or request a custom quote.
      </p>
    );
  }

  return (
    <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <li
          key={product.sku}
          className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/10"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
            {product.images[0] ? (
              <Image
                src={normalizeImageSource(product.images[0])}
                alt={product.name}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-stone-500">
                Image unavailable
              </div>
            )}
          </div>
          <div className="p-5 sm:p-6">
            <p className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-amber-900">
              {product.category} · SKU {product.sku}
            </p>
            <h3 className="mt-3 font-display text-xl text-stone-900">
              {product.name}
            </h3>
            <p className="mt-3 text-sm leading-6 text-stone-500">
              Specifications, options and trade pricing available on request.
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
