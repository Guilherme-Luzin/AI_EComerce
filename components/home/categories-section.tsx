import type { CategoryItem } from "./types";

type CategoriesSectionProps = {
  items: CategoryItem[];
};

export function CategoriesSection({ items }: CategoriesSectionProps) {
  return (
    <section id="categorias" className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-stone-500">
              Categorias
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
              Organize a vitrine por universos que facilitam a descoberta.
            </h2>
          </div>
          <a href="#produtos" className="hidden text-sm font-semibold text-stone-700 md:inline-flex">
            Ver destaques
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className={`rounded-[2rem] border border-stone-200 bg-gradient-to-br ${item.accent} p-8 shadow-sm`}
            >
              <div className="flex min-h-64 flex-col justify-between gap-8">
                <span className="inline-flex w-fit rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-stone-700">
                  Colecao
                </span>
                <div className="space-y-3">
                  <h3 className="text-3xl font-semibold text-stone-950">{item.title}</h3>
                  <p className="max-w-md text-base leading-7 text-stone-700">{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
