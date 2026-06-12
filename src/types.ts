export type Category = 'Chaussures' | 'Vêtements' | 'Accessoires';

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  oldPrice?: number;
  pricePrefix?: string;
  category: Category;
  image: string;
  gallery: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  features: string[];
  isNew?: boolean;
  isPopular?: boolean;
  bulkPricing?: { quantity: number; unitPrice: number }[];
}

export function getProductUnitPrice(product: Product, quantity: number): number {
  if (!product.bulkPricing || product.bulkPricing.length === 0) {
    return product.price;
  }
  const sortedTiers = [...product.bulkPricing].sort((a, b) => b.quantity - a.quantity);
  const matched = sortedTiers.find((t) => quantity >= t.quantity);
  return matched ? matched.unitPrice : product.price;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  date: string;
  comment: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface OrderDetails {
  lastName: string;
  firstName: string;
  email: string;
  address: string;
  zipCode: string;
  city: string;
  country: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}
