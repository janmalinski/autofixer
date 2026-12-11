import type { Product } from './types';

import productJson from './product.json';

export const product = productJson as Product;

export const productImages = {
  photo: require('@/assets/product/bushing.webp'),
  diagram: require('@/assets/product/diagram.webp'),
  brand: require('@/assets/product/lemforder.webp'),
} as const;

export const featureAssets: Record<string, { teaser: number }> = {
  '1000062': { teaser: require('@/assets/product/features/teaser-1000062.jpg') },
  '1000074': { teaser: require('@/assets/product/features/teaser-1000074.jpg') },
  '1000021': { teaser: require('@/assets/product/features/teaser-1000021.jpg') },
  '1000026': { teaser: require('@/assets/product/features/teaser-1000026.jpg') },
  '1000023': { teaser: require('@/assets/product/features/teaser-1000023.jpg') },
  '1000005': { teaser: require('@/assets/product/features/teaser-1000005.jpg') },
};

export function formatPrice(value: number, currency = product.currency): string {
  return `${value.toFixed(2).replace('.', ',')} ${currency}`;
}
