import {
  type BenefitItem,
  type CategoryItem,
  type FeaturedProductItem,
  type SocialProofItem,
  BenefitsSection,
  CategoriesSection,
  FeaturedProductsSection,
  FinalCtaSection,
  HeroSection,
  SocialProofSection,
} from "@/components/home";

const benefits: BenefitItem[] = [
  {
    title: "Entrega agil em todo o Brasil",
    description: "Operacao preparada para despachar pedidos com rapidez e rastreio claro.",
  },
  {
    title: "Pagamento simples e seguro",
    description: "Checkout pensado para conversao com opcoes populares e transparencia.",
  },
  {
    title: "Curadoria que reduz a duvida",
    description: "Selecao enxuta de itens que combinam qualidade, estilo e giro de estoque.",
  },
  {
    title: "Suporte que acompanha a compra",
    description: "Atendimento direto para tirar duvidas antes e depois do pedido.",
  },
];

const categories: CategoryItem[] = [
  {
    title: "Moda",
    description: "Pecas versateis para renovar colecoes sazonais e produtos de giro.",
    accent: "from-amber-200 via-orange-100 to-white",
  },
  {
    title: "Eletronicos",
    description: "Itens conectados e acessorios que reforcam valor percebido.",
    accent: "from-sky-200 via-cyan-100 to-white",
  },
  {
    title: "Casa",
    description: "Produtos que combinam funcionalidade, organizacao e identidade visual.",
    accent: "from-emerald-200 via-lime-100 to-white",
  },
  {
    title: "Acessorios",
    description: "Complementos estrategicos para aumentar ticket medio com naturalidade.",
    accent: "from-rose-200 via-pink-100 to-white",
  },
];

const featuredProducts: FeaturedProductItem[] = [
  {
    name: "Bolsa Canvas Horizon",
    price: "R$ 189",
    originalPrice: "R$ 229",
    badge: "Mais vendido",
    category: "Acessorios",
  },
  {
    name: "Headphone Pulse Air",
    price: "R$ 349",
    originalPrice: "R$ 429",
    badge: "Oferta da semana",
    category: "Eletronicos",
  },
  {
    name: "Luminaria Arc Minimal",
    price: "R$ 159",
    badge: "Novo",
    category: "Casa",
  },
  {
    name: "Jaqueta Urban Layer",
    price: "R$ 279",
    originalPrice: "R$ 339",
    badge: "Estoque limitado",
    category: "Moda",
  },
];

const socialProof: SocialProofItem[] = [
  {
    value: "4.9/5",
    label: "avaliacao media em experiencias de compra premium",
  },
  {
    value: "+12 mil",
    label: "clientes atendidos em jornadas de compra com foco em recorrencia",
  },
  {
    value: "24h",
    label: "para processar pedidos priorizados em campanhas e lancamentos",
  },
];

export default function HomePage() {
  return (
    <main className="bg-stone-50 text-stone-950">
      <HeroSection />
      <BenefitsSection items={benefits} />
      <CategoriesSection items={categories} />
      <FeaturedProductsSection items={featuredProducts} />
      <SocialProofSection items={socialProof} />
      <FinalCtaSection />
    </main>
  );
}
