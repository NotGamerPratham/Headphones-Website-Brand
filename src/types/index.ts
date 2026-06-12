export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  colors: ProductColor[];
  specs: ProductSpecs;
  features: string[];
  images: string[];
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  recommended?: boolean;
}

export interface ProductColor {
  name: string;
  hex: string;
  image: string;
  gradient: string;
}

export interface ProductSpecs {
  driverSize: string;
  frequencyResponse: string;
  impedance: string;
  sensitivity: string;
  batteryLife: string;
  chargingTime: string;
  weight: string;
  connectivity: string;
  codec: string;
  noiseCancellation: string;
  waterResistance: string;
}

export interface ComponentPart {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  position: [number, number, number];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  product?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface CartItem {
  productId: string;
  color: string;
  quantity: number;
}

export interface ComparisonModel {
  id: string;
  name: string;
  price: number;
  specs: Partial<ProductSpecs>;
  highlight: string;
  recommended?: boolean;
}

export type NavLink = {
  label: string;
  href: string;
};
