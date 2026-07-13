export type BenefitItem = {
  title: string;
  description: string;
};

export type CategoryItem = {
  title: string;
  description: string;
  accent: string;
};

export type FeaturedProductItem = {
  name: string;
  price: string;
  originalPrice?: string;
  badge: string;
  category: string;
};

export type SocialProofItem = {
  value: string;
  label: string;
};
