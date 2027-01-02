import type { Metadata } from "next";
import { site } from "@/lib/site";

export const founderBio =
  "Akshat Modi is the Founder and Director of AURJA, a diamond jewelry manufacturer based at the Surat Diamond Bourse in India. He founded AURJA in 2026 to give jewelers, showrooms and jewelry brands a flexible manufacturing partner. AURJA offers private label and ODM jewelry with natural and lab-grown diamonds, set in 9K, 10K, 14K and 18K gold, with IGI-graded stones and no fixed minimum order quantity. Akshat works with trade customers on design development, samples and timelines, and orders ship worldwide on terms agreed for each order. AURJA is registered with GST, Udyam/MSME and GJEPC.";

export const gjepcRegistration = "GJEPC/1030/7000108638/AM/I";
export const tradeContentLastModified = "2027-01-01";

export const tradePageSlugs = [
  "wholesale",
  "manufacturing",
  "private-label",
  "custom-jewellery-manufacturing",
  "manufacturing-process",
  "export",
  "trade-catalogue",
  "quality-certifications",
  "request-quote",
  "become-a-partner",
  "case-studies",
] as const;

export type TradePageSlug = (typeof tradePageSlugs)[number];
export type TradeLink = { label: string; href: string };
export type TradePageSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type TradePageContent = {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  sections: TradePageSection[];
  related: TradeLink[];
};

export const tradePages: Record<TradePageSlug, TradePageContent> = {
  wholesale: {
    title: "Diamond Jewelry Wholesale Supplier in Surat | AURJA",
    description:
      "AURJA works with jewelers, showrooms and brands on private-label and ODM diamond jewelry, with no fixed minimum order quantity.",
    eyebrow: "For jewelers and brands",
    heading: "Diamond jewelry wholesale, shaped around your brief",
    intro:
      "AURJA is a diamond jewelry manufacturer and wholesale supplier based at the Surat Diamond Bourse in India. We work with jewelers, showrooms and jewelry brands on private-label and ODM requirements. There is no fixed minimum order quantity; order size, samples and timelines are agreed for each customer requirement.",
    sections: [
      {
        heading: "A trade partner for your requirements",
        paragraphs: [
          "We make diamond jewelry with natural and lab-grown diamonds in 9K, 10K, 14K and 18K gold. Share the product type, design references, metal and diamond specifications you need, and we will review what can be made for your brief.",
          "AURJA was founded in 2026. You work directly with the team on designs, samples, specifications and a written quotation for your requirement.",
        ],
      },
      {
        heading: "No fixed MOQ",
        paragraphs: [
          "AURJA does not set a fixed minimum order quantity. Order quantities, sample requirements and lead times are agreed with each customer after reviewing the designs and specifications.",
        ],
      },
      {
        heading: "How to begin",
        bullets: [
          "Send your company details, product requirement, quantities and target timeline through the quote form.",
          "Review the proposed specifications, sample plan, price and delivery terms with our team.",
          "Confirm the final order and payment terms in a written agreement before production begins.",
        ],
      },
    ],
    related: [
      { label: "Manufacturing capabilities", href: "/manufacturing" },
      { label: "Private label", href: "/private-label" },
      { label: "Trade catalogue", href: "/trade-catalogue" },
      { label: "Request a quote", href: "/request-quote#quote-form" },
    ],
  },
  manufacturing: {
    title: "Diamond Jewelry Manufacturer in Surat, India | AURJA",
    description:
      "Explore AURJA's diamond jewelry manufacturing for trade buyers, including private-label and ODM work agreed to each customer brief.",
    eyebrow: "Manufacturing",
    heading: "Diamond jewelry manufacturing in Surat",
    intro:
      "AURJA is a Surat-based diamond jewelry manufacturer serving jewelers, showrooms and jewelry brands. We make natural and lab-grown diamond jewelry and take on private-label and ODM requirements. Each enquiry is reviewed against its design direction, materials, quantities and destination-market requirements.",
    sections: [
      {
        heading: "Materials and product requirements",
        paragraphs: [
          "Gold purities include 9K, 10K, 14K and 18K. Natural and lab-grown diamond type is clearly identified on the certificate and invoice. Diamonds are graded by IGI; the report number is listed with each piece. Other labs can be arranged for international markets.",
          "Gold purity is declared on the certificate and invoice. Hallmarking is arranged as required by the destination market.",
        ],
      },
      {
        heading: "Capacity and order planning",
        paragraphs: [
          "There is no fixed minimum order quantity. Capacity scales to your order size; we confirm samples and timelines for each requirement after reviewing the scope.",
        ],
      },
      {
        heading: "Manufacturing arrangements",
        bullets: [
          "Private-label and ODM requirements are discussed against your approved brief.",
          "Specifications, sample approvals, price and payment terms are confirmed in writing for each order.",
          "Couriers, shipping method and incoterms are agreed per order according to availability.",
        ],
      },
    ],
    related: [
      { label: "Manufacturing process", href: "/manufacturing-process" },
      { label: "Custom jewelry manufacturing", href: "/custom-jewellery-manufacturing" },
      { label: "Quality and certifications", href: "/quality-certifications" },
    ],
  },
  "private-label": {
    title: "Private Label Diamond Jewelry Manufacturer | AURJA",
    description:
      "AURJA works with jewelry brands and showrooms on private-label diamond jewelry, with specifications and order terms agreed per project.",
    eyebrow: "Private label",
    heading: "Private-label jewelry for brands and showrooms",
    intro:
      "AURJA works with jewelry brands and showrooms that want to develop or source diamond jewelry under their own label. We make natural and lab-grown diamond jewelry in 9K, 10K, 14K and 18K gold. Design scope, quantities, samples, labeling and timelines are reviewed and agreed for each project.",
    sections: [
      {
        heading: "A clear brief before production",
        paragraphs: [
          "Tell us about your range, customer, preferred designs, metal and diamond specifications, and any packaging or labelling requirements. We will confirm which details can be supported and provide a written quotation before you place an order.",
        ],
      },
      {
        heading: "No fixed minimum order quantity",
        paragraphs: [
          "There is no fixed MOQ. The order quantity, sample policy and lead time are agreed per customer requirement after we review the design and production scope.",
        ],
      },
      {
        heading: "Materials and disclosure",
        bullets: [
          "Natural or lab-grown diamond type is identified on the certificate and invoice.",
          "Gold purity is declared on the certificate and invoice; hallmarking is arranged as required by the destination market.",
          "Payment terms and delivery arrangements are recorded in a written agreement.",
        ],
      },
    ],
    related: [
      { label: "Wholesale for jewelers", href: "/wholesale" },
      { label: "Custom ODM manufacturing", href: "/custom-jewellery-manufacturing" },
      { label: "Request a quote", href: "/request-quote#quote-form" },
    ],
  },
  "custom-jewellery-manufacturing": {
    title: "ODM Jewelry Development for Your Brand | AURJA Surat",
    description:
      "Explore AURJA's published jewelry designs for ODM. Discuss available material, stone, sizing and branding options, samples and order terms.",
    eyebrow: "Custom manufacturing",
    heading: "ODM jewelry, adapted for your brand",
    intro:
      "ODM typically starts with a manufacturer's existing design, which a brand can select and adapt to its product requirements. Browse AURJA's published trade designs and share the SKUs and changes you have in mind. We will confirm which options are feasible for each design, along with specifications, sample requirements and order terms before production.",
    sections: [
      {
        heading: "What to include in an ODM request",
        bullets: [
          "The catalogue SKU or design, jewelry type, intended customer and quantity.",
          "Requested options, such as gold purity or colour, natural or lab-grown diamonds, stone details, ring size or chain length.",
          "Any logo, hallmark, packaging or other brand requirements.",
          "Your sample needs, requested timeline and destination country.",
          "Any market-specific certificate, hallmarking or shipping requirements.",
        ],
      },
      {
        heading: "From selected design to approved order",
        paragraphs: [
          "A catalogue image is a starting reference, not a complete product specification. Confirm the agreed metal, stones, dimensions and other product details in writing. If a requested change needs a CAD or 3D review, ask our team to confirm the available development steps; approve any design preview and required sample before production begins. Final specifications, sample arrangements, payment terms and timeline are recorded for the order.",
        ],
      },
      {
        heading: "Branding and design exclusivity",
        paragraphs: [
          "Brand marks and other labeling requirements are reviewed for the design and destination market. Do not assume a published design is exclusive to your brand. If exclusivity or design ownership is important to your project, discuss and document the arrangement with AURJA before confirming the order.",
        ],
      },
      {
        heading: "No fixed MOQ",
        paragraphs: [
          "AURJA has no fixed minimum order quantity. Sample availability, quantities and lead times depend on the design and are agreed per customer requirement.",
        ],
      },
    ],
    related: [
      { label: "Manufacturing process", href: "/manufacturing-process" },
      { label: "Private label", href: "/private-label" },
      { label: "Request a quote", href: "/request-quote#quote-form" },
    ],
  },
  "manufacturing-process": {
    title: "ODM Jewelry Manufacturing Process: Design to Dispatch | AURJA",
    description:
      "See how AURJA reviews a published ODM design, confirms requested specifications and samples, and coordinates production and dispatch.",
    eyebrow: "How we work",
    heading: "A clear ODM process from design to dispatch",
    intro:
      "ODM enquiries can start with a design from AURJA's published trade catalogue. We review the requested adaptations and confirm product specifications, sample requirements, order size, payment terms and timeline with you before production. No standard lead time or fixed MOQ is promised; the plan is confirmed for each requirement.",
    sections: [
      {
        heading: "The ODM review and manufacturing steps",
        bullets: [
          "1. Select a design: share the catalogue SKU or the published design you want to discuss.",
          "2. Specify options: outline the requested metal, stones, dimensions, branding and destination-market requirements.",
          "3. Confirm product details: review feasibility and agree the material, stone and other specifications in writing rather than relying on images alone.",
          "4. Review design changes: where available and needed, review and approve a CAD or 3D preview before a sample or production step.",
          "5. Sample and approve: agree whether a sample is needed, then confirm the approved sample and final specifications.",
          "6. Confirm the order: record quantity, payment terms and timeline in writing.",
          "7. Production and quality: manufacture against the approved order and confirm applicable checks, reports and destination-market hallmarking arrangements.",
          "8. Packing and dispatch: agree the shipping method, courier, incoterms and documents for the order.",
        ],
      },
      {
        heading: "Timelines are confirmed per requirement",
        paragraphs: [
          "Sample and production lead times depend on the design, requested changes, materials, quantities and approvals. AURJA confirms the timeline for your project after reviewing the requirement rather than publishing a generic estimate.",
        ],
      },
    ],
    related: [
      { label: "Request a quote", href: "/request-quote#quote-form" },
      { label: "Quality and certifications", href: "/quality-certifications" },
      { label: "Export and shipping terms", href: "/export" },
    ],
  },
  export: {
    title: "Diamond Jewelry Export and Shipping Terms | AURJA",
    description:
      "AURJA coordinates international jewelry orders worldwide. Shipping methods, couriers, incoterms, documents and payment terms are agreed per order.",
    eyebrow: "International orders",
    heading: "Export and shipping, agreed order by order",
    intro:
      "AURJA works with trade customers internationally from Surat, India. Orders can ship worldwide; the shipping method, courier, incoterms and required documents are agreed for each order according to availability and destination requirements.",
    sections: [
      {
        heading: "Terms confirmed before dispatch",
        bullets: [
          "Destination country and delivery address.",
          "Available courier and shipping method for the order.",
          "Applicable incoterms and responsibility for charges.",
          "Required export, customs and product documents.",
          "Packing, insurance and expected transit arrangements.",
        ],
      },
      {
        heading: "Payment and product declarations",
        paragraphs: [
          "Payment terms are agreed with the customer in a written agreement. Metal purity and diamond type, natural or lab-grown, are stated on every invoice. Gold purity is declared on the certificate and invoice; hallmarking is arranged as required by the destination market.",
        ],
      },
      {
        heading: "Country-specific requirements",
        paragraphs: [
          "Import duties, hallmark rules, documentation and delivery availability vary by destination. Share your country and requirements with us so the applicable arrangements can be reviewed before an order is confirmed.",
        ],
      },
    ],
    related: [
      { label: "Quality and certifications", href: "/quality-certifications" },
      { label: "Manufacturing process", href: "/manufacturing-process" },
      { label: "Request a quote", href: "/request-quote#quote-form" },
    ],
  },
  "trade-catalogue": {
    title: "Trade Catalogue: Diamond Jewelry Designs | AURJA",
    description:
      "Browse AURJA's published trade designs by SKU. Public listings omit prices; request a quote for design, metal, diamond and quantity-based terms.",
    eyebrow: "Trade catalogue",
    heading: "Published designs for trade enquiries",
    intro:
      "Browse AURJA's currently published designs for jewelers, showrooms and brands. The public catalogue lists selected rings, earrings, bracelets and necklaces by SKU, without retail prices. Metal, diamond, customization and private-label options are confirmed per design and order.",
    sections: [
      {
        heading: "Materials and pricing",
        paragraphs: [
          "Metal purity can be requested in 9K, 10K, 14K or 18K; suitability and hallmarking are confirmed for each design and destination market. Natural and lab-grown diamond options are discussed per design. Public prices are not shown; quotations are prepared against the agreed specifications and quantities.",
        ],
      },
    ],
    related: [
      { label: "Request a trade quote", href: "/request-quote#quote-form" },
      { label: "Private-label manufacturing", href: "/private-label" },
      { label: "Quality and certifications", href: "/quality-certifications" },
    ],
  },
  "quality-certifications": {
    title: "Jewelry Quality and Certifications | AURJA",
    description:
      "Read AURJA's approved information on GJEPC, GST and Udyam/MSME registration, IGI diamond grading, invoices and destination-market hallmarking.",
    eyebrow: "Quality and certifications",
    heading: "Clear declarations and market-specific requirements",
    intro:
      "AURJA shares the product and business information trade customers need to review an order. Diamond grading, metal purity, diamond type and destination-market hallmarking are handled as separate requirements and confirmed for each piece and market.",
    sections: [
      {
        heading: "Approved business registrations",
        bullets: [
          `AURJA is registered with GJEPC (Registration No. ${gjepcRegistration}).`,
          "AURJA is a GST-registered and Udyam/MSME-registered business based in Surat, India.",
        ],
      },
      {
        heading: "Diamond grading and disclosure",
        bullets: [
          "Diamonds are graded by IGI; the report number is listed with each piece. Other labs can be arranged for international markets.",
          "Lab-grown diamond jewelry is clearly identified as laboratory-grown on the certificate and invoice.",
          "Metal purity and diamond type (natural or lab-grown) are stated on every invoice.",
        ],
      },
      {
        heading: "Gold purity and hallmarking",
        paragraphs: [
          "Gold purity is declared on the certificate and invoice. Hallmarking is arranged as required by the destination market. AURJA does not make a blanket BIS or HUID claim for every piece.",
        ],
      },
    ],
    related: [
      { label: "About AURJA", href: "/about" },
      { label: "Manufacturing process", href: "/manufacturing-process" },
      { label: "Export and shipping terms", href: "/export" },
    ],
  },
  "request-quote": {
    title: "Request a Diamond Jewelry Manufacturing Quote | AURJA",
    description:
      "Send AURJA your company, country, jewelry type, quantity, metal, diamond, target price and timeline requirements for a trade quotation.",
    eyebrow: "Request a quote",
    heading: "Tell us what you want to make",
    intro:
      "Share the details of your trade requirement and continue the enquiry with AURJA over WhatsApp. There is no fixed MOQ. Order quantities, samples, price, payment terms and timelines are reviewed and agreed for each requirement.",
    sections: [
      {
        heading: "What happens next",
        paragraphs: [
          "Your enquiry opens a pre-filled WhatsApp message addressed to AURJA. Review the message and send it to start the conversation. Submitting the form does not place an order or confirm a price or delivery date.",
        ],
      },
    ],
    related: [
      { label: "Wholesale for jewelers", href: "/wholesale" },
      { label: "Manufacturing capabilities", href: "/manufacturing" },
      { label: "Export information", href: "/export" },
    ],
  },
  "become-a-partner": {
    title: "Become an AURJA Jewelry Manufacturing Partner",
    description:
      "Jewelers, showrooms and brands can discuss private-label or ODM diamond jewelry development and manufacturing with AURJA in Surat.",
    eyebrow: "Trade partnerships",
    heading: "Build a manufacturing relationship with AURJA",
    intro:
      "AURJA partners with jewelers, showrooms and jewelry brands on private-label and ODM diamond jewelry. We are a startup founded in 2026, and we review each partnership directly with the buyer rather than making unverified claims about client numbers or production scale.",
    sections: [
      {
        heading: "A practical start",
        bullets: [
          "Tell us about your business, customer markets and product range.",
          "Share the designs, materials, quantities and target timeline you have in mind.",
          "Agree sample requirements, specifications, pricing and written payment terms before ordering.",
        ],
      },
      {
        heading: "What we can discuss",
        paragraphs: [
          "AURJA offers private-label and ODM work, natural and lab-grown diamond jewelry, no fixed MOQ and gold purities of 9K, 10K, 14K and 18K. Availability and arrangements are confirmed for the individual design and destination market.",
        ],
      },
    ],
    related: [
      { label: "Wholesale", href: "/wholesale" },
      { label: "Private label", href: "/private-label" },
      { label: "Request a quote", href: "/request-quote#quote-form" },
    ],
  },
  "case-studies": {
    title: "AURJA Jewelry Manufacturing Case Studies",
    description:
      "AURJA does not publish customer case studies without written permission. Learn about the manufacturing process and how to discuss a project.",
    eyebrow: "Customer stories",
    heading: "Customer case studies are not published",
    intro:
      "AURJA does not publish customer names, orders or project details without written permission. There are no public case studies to share at this time. We can explain how a new requirement is reviewed and agreed without disclosing another customer's information.",
    sections: [
      {
        heading: "How we work with a trade customer",
        paragraphs: [
          "A project begins with a brief, followed by specification review, any agreed sampling, written approval of the quotation and terms, production and coordinated dispatch. Sample and production timelines are confirmed individually.",
        ],
      },
    ],
    related: [
      { label: "Manufacturing process", href: "/manufacturing-process" },
      { label: "Quality and certifications", href: "/quality-certifications" },
      { label: "Request a quote", href: "/request-quote#quote-form" },
    ],
  },
};

export function getTradeMetadata(slug: TradePageSlug): Metadata {
  const page = tradePages[slug];
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: page.title,
      description: page.description,
      type: "website",
      url: new URL(`/${slug}`, site.url).toString(),
    },
  };
}
