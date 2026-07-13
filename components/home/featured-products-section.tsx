import type { FeaturedProductItem } from "./types";

type FeaturedProductsSectionProps = {
  items: FeaturedProductItem[];
};

export function FeaturedProductsSection({ items }: FeaturedProductsSectionProps) {
  return (
    <section id="produtos" className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl space-y-3">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
            Produtos em destaque
          </span>
          <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
            Cards prontos para vender com clareza, contexto e senso de urgencia.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.name}
              className="rounded-[1.75rem] border border-stone-200 bg-white p-5 shadow-sm"
            >
              <div className="flex h-52 items-end rounded-[1.5rem] bg-gradient-to-br from-stone-900 via-stone-700 to-stone-500 p-4">
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-stone-800">
                  {item.badge}
                </span>
              </div>
              <div className="mt-5">
                <p className="text-sm text-stone-500">{item.category}</p>
                <h3 className="mt-2 text-xl font-semibold text-stone-950">{item.name}</h3>
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-2xl font-semibold text-stone-950">{item.price}</span>
                  {item.originalPrice ? (
                    <span className="text-sm text-stone-400 line-through">{item.originalPrice}</span>
                  ) : null}
                </div>
                <a
                  href="#"
                  className="mt-5 inline-flex rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-stone-400"
                >
                  Ver produto
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
