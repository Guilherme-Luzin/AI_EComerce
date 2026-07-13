import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-8 sm:pb-24 sm:pt-10">
      <div className="absolute inset-x-0 top-0 -z-10 mx-auto h-72 max-w-6xl rounded-full bg-amber-200/40 blur-3xl" />
      <div className="mx-auto max-w-6xl">
        <header className="mb-14 flex items-center justify-between gap-6">
          <Link href="/" className="text-lg font-semibold tracking-[0.2em] text-stone-900 uppercase">
            Nova Era
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-stone-700 md:flex">
            <a href="#categorias">Categorias</a>
            <a href="#produtos">Destaques</a>
            <a href="#prova-social">Clientes</a>
          </nav>
        </header>

        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-8">
            <div className="space-y-5">
              <span className="inline-flex rounded-full border border-amber-300 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-700 shadow-sm">
                Curadoria para vender melhor
              </span>
              <h1 className="max-w-3xl text-5xl font-semibold leading-none tracking-tight text-stone-950 sm:text-6xl lg:text-7xl">
                Produtos desejados, compra simples e uma vitrine que converte.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-stone-700">
                Uma landing page limpa e estrategica para apresentar colecoes, reforcar
                confianca e conduzir o cliente da descoberta ate a decisao de compra.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#produtos"
                className="inline-flex items-center justify-center rounded-full bg-stone-950 px-6 py-3 text-sm font-semibold text-stone-50 transition hover:bg-stone-800"
              >
                Comprar agora
              </a>
              <a
                href="#categorias"
                className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-400"
              >
                Ver colecoes
              </a>
            </div>

            <div className="grid max-w-2xl gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-stone-200 bg-white/80 p-4 shadow-sm">
                <p className="text-2xl font-semibold text-stone-950">+180</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">itens prontos para campanhas e vitrines sazonais</p>
              </div>
              <div className="rounded-3xl border border-stone-200 bg-white/80 p-4 shadow-sm">
                <p className="text-2xl font-semibold text-stone-950">3x</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">mais clareza na apresentacao de categorias e beneficios</p>
              </div>
              <div className="rounded-3xl border border-stone-200 bg-white/80 p-4 shadow-sm">
                <p className="text-2xl font-semibold text-stone-950">24h</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">para ativar uma campanha com destaque de produtos</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute right-8 top-8 h-24 w-24 rounded-full bg-amber-200/70 blur-2xl" />
            <div className="rounded-[2rem] border border-stone-200 bg-white p-5 shadow-[0_30px_80px_rgba(28,25,23,0.08)]">
              <div className="rounded-[1.5rem] bg-stone-950 p-6 text-stone-50">
                <div className="flex items-center justify-between text-sm text-stone-300">
                  <span>Lancamento da semana</span>
                  <span>Frete estrategico</span>
                </div>
                <div className="mt-10 rounded-[1.5rem] bg-gradient-to-br from-amber-200 via-orange-100 to-stone-50 p-6 text-stone-950">
                  <p className="text-sm uppercase tracking-[0.3em] text-stone-600">Colecao destaque</p>
                  <h2 className="mt-3 text-3xl font-semibold leading-tight">
                    Essenciais que unem design, margem e desejo.
                  </h2>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-stone-700">
                    Monte campanhas com combinacoes de produtos, beneficios claros e chamadas
                    prontas para acao.
                  </p>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-stone-300">Ticket sugerido</p>
                    <p className="mt-2 text-2xl font-semibold">R$ 240+</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm text-stone-300">Recompra estimada</p>
                    <p className="mt-2 text-2xl font-semibold">Mensal</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
