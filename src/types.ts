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
