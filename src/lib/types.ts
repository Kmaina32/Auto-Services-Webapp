export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: 'T-shirts' | 'Hoodies' | 'Stickers' | 'Caps' | 'Accessories';
  data_ai_hint?: string;
};
