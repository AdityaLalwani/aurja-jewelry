import Link from "next/link";
import Image from "next/image";
import { tradeImages } from "@/lib/trade-images";
import { ArrowRightIcon } from "../icons";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    number: "01",
    title: "Wholesale",
    description:
      "Jewellery supply for jewellers, showrooms and established brands.",
    href: "/wholesale",
    image: tradeImages.tennisBracelet,
  },
  {
    number: "02",
    title: "OEM manufacturing",
    description:
      "Develop and produce jewellery around your designs and specifications.",
    href: "/manufacturing",
    image: tradeImages.diamondRing,
  },
  {
    number: "03",
    title: "Private label",
    description:
      "Explore jewellery development under your own brand, scoped to your brief.",
    href: "/private-label",
    image: tradeImages.diamondStudsNeutral,
  },
  {
    number: "04",
    title: "Export",
    description:
      "Discuss destination, shipping and order terms with our trade team.",
    href: "/export",
    image: tradeImages.necklaceModel,
  },
];

export function TradeServicesSection() {
  return (
    <section
      id="trade-services"
      className="border-y border-stone-200 bg-white px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Trade services"
          title="A manufacturing partner for your next collection"
          description="From wholesale sourcing to private-label and OEM projects, discuss a jewellery requirement shaped around your business."
        />

        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600/60"
            >
              <div className="relative aspect-[1.45] overflow-hidden bg-stone-200">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-stone-950/10" />
                <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-stone-950/30 text-xs font-medium text-white backdrop-blur-sm">
                  {service.number}
                </span>
                <span className="absolute bottom-4 left-5 font-display text-xl text-white">
                  {service.title}
                </span>
              </div>
              <div className="p-5">
                <p className="min-h-12 text-sm leading-6 text-stone-600">
                  {service.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-stone-800">
                  Explore service
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
