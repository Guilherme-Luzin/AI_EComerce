export function FinalCtaSection() {
  return (
    <section className="px-6 pb-20 pt-8 sm:pb-24">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-stone-950 px-8 py-12 text-stone-50 shadow-[0_30px_80px_rgba(28,25,23,0.14)] sm:px-12 sm:py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
              Pronto para crescer
            </span>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              Transforme sua home em uma vitrine que orienta, convence e vende.
            </h2>
            <p className="text-base leading-7 text-stone-300">
              Use esta base para evoluir catalogo, campanhas sazonais e experiencias de compra
              mais fortes sem reconstruir a identidade da pagina do zero.
            </p>
          </div>

          <a
            href="#produtos"
            className="inline-flex items-center justify-center rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-200"
          >
            Explorar destaques
          </a>
        </div>
      </div>
    </section>
  );
}
