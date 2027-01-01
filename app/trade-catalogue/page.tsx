import Link from "next/link";
import { TradePageShell, TradeProductGrid } from "@/components/b2b/TradePage";
import { getTradeCatalogueProducts } from "@/lib/trade-catalogue";
import { getTradeMetadata } from "@/lib/trade-content";

export const metadata = getTradeMetadata("trade-catalogue");

export default async function TradeCataloguePage() {
  const products = await getTradeCatalogueProducts();
  const categoryCounts = products.reduce<Record<string, number>>(
    (counts, product) => {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
      return counts;
    },
    {},
  );

  return (
    <TradePageShell slug="trade-catalogue">
      <section className="mt-12 border-t border-stone-200 pt-10">
        <h2 className="font-display text-2xl font-medium text-stone-900 sm:text-3xl">
          A working catalogue for trade enquiries
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-stone-600 sm:text-base">
          Use this catalogue to identify designs for wholesale, private-label
          and custom manufacturing enquiries. Every listing includes its AURJA
          SKU: share that SKU with your material and quantity requirements when
          requesting a quotation. Pricing and specifications are confirmed per
          enquiry.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {Object.entries(categoryCounts).map(([category, count]) => (
            <span
              key={category}
              className="rounded-full border border-stone-300 bg-white px-4 py-2 text-xs text-stone-700"
            >
              {category} <span className="text-stone-400">·</span> {count}{" "}
              {count === 1 ? "SKU" : "SKUs"}
            </span>
          ))}
          <span className="rounded-full border border-amber-700/20 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-900">
            {products.length} published trade{" "}
            {products.length === 1 ? "SKU" : "SKUs"}
          </span>
        </div>
        <Link
          href="/request-quote#quote-form"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-stone-900 px-6 text-xs font-medium uppercase tracking-[0.15em] text-white transition-colors hover:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/60"
        >
          Request a quote
        </Link>
        <TradeProductGrid products={products} />
      </section>
    </TradePageShell>
  );
}
