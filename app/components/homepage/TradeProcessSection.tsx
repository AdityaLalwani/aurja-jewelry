import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    number: "01",
    title: "Share your brief",
    description:
      "Send design references, specifications, quantities and your requested timeline.",
  },
  {
    number: "02",
    title: "Review the scope",
    description:
      "Discuss feasibility, materials, sample requirements and the details of your project.",
  },
  {
    number: "03",
    title: "Agree the order",
    description:
      "Confirm specifications, samples, pricing, payment terms and timeline in writing.",
  },
  {
    number: "04",
    title: "Production & dispatch",
    description:
      "Work proceeds against the approved order and agreed shipping terms.",
  },
];

export function TradeProcessSection() {
  return (
    <section className="bg-stone-950 px-5 py-16 text-white sm:px-8 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How we work"
          title="From your brief to an agreed production plan"
          description="Each project is reviewed individually. Specifications, samples, quantities and timelines are confirmed with you before production."
          align="left"
          tone="inverse"
        />

        <ol className="relative mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li
              key={step.number}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-amber-200/40 hover:bg-white/[0.07] motion-safe:animate-fade-up"
              style={{ animationDelay: `${Number(step.number) * 90}ms` }}
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-200/40 font-display text-sm text-amber-200">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-7 font-display text-xl text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-stone-300">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
