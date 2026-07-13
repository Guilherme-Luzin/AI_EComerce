import type { SocialProofItem } from "./types";

type SocialProofSectionProps = {
  items: SocialProofItem[];
};

export function SocialProofSection({ items }: SocialProofSectionProps) {
  return (
    <section id="prova-social" className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
              Prova social
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
              Confianca se constroi com experiencia consistente em cada etapa.
            </h2>
            <p className="text-base leading-7 text-stone-600">
              Esta estrutura comunica organizacao, valor e seguranca para lojas que precisam
              transformar visitas em intencao real de compra.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.value}
                className="rounded-[1.5rem] bg-stone-100 p-6"
              >
                <p className="text-3xl font-semibold text-stone-950">{item.value}</p>
                <p className="mt-3 text-sm leading-7 text-stone-600">{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
