import type { BenefitItem } from "./types";

type BenefitsSectionProps = {
  items: BenefitItem[];
};

export function BenefitsSection({ items }: BenefitsSectionProps) {
  return (
    <section className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex max-w-2xl flex-col gap-3">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
            Beneficios da experiencia
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
            Uma base comercial pensada para destacar valor antes do preco.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-5 h-12 w-12 rounded-2xl bg-amber-100" />
              <h3 className="text-xl font-semibold text-stone-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-600">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
