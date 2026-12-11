import type { IconName } from '@/shared/ui/icon';

export type SpecRow = { label: string; value: string };

export type SpecGroup = {
  id: string;
  title: string;
  subtitle: string;
  source: 'autofixer' | 'tecdoc';
  rows: SpecRow[];
};

export type KeyFeature = {
  id: string;
  label: string;
  value: string;
  description: string;
  score: number;
};

export type Alternative = {
  id: string;
  brand: string;
  number: string;
  title: string;
  price: number;
  highlights: SpecRow[];
  recommended?: boolean;
};

export type Benefit = {
  icon: IconName;
  title: string;
  text: string;
};

export type Review = {
  author: string;
  text: string;
  rating: number;
  date: string;
};

export type OemCode = { brand: string; code: string };

export type FitmentGroup = { brand: string; models: string[] };

export type Product = {
  id: string;
  name: string;
  brand: string;
  series: string;
  variantNumber: string;
  articleNumber: string;
  price: number;
  currency: string;
  inStock: boolean;
  shipping: string;
  delivery: string;
  buyersCount: number;
  rating: number;
  reviewsCount: number;
  breadcrumbs: string[];
  badges: { type: 'bestseller' | 'cheapest'; label: string }[];
  images: { id: string; kind: 'photo' | 'diagram' | 'brand' }[];
  keyFeatures: KeyFeature[];
  specGroups: SpecGroup[];
  fitment: FitmentGroup[];
  oemCodes: OemCode[];
  brandAbout: string;
  alternatives: Alternative[];
  benefits: Benefit[];
  reviews: Review[];
};
