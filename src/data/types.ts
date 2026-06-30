export type Category = {
  slug: string;
  name: string;
  description: string;
  productCount: number;
  hue: number; // for procedural imagery
  image?: string;
};

export type Brand = {
  slug: string;
  name: string;
  tagline: string;
  productCount: number;
  hue: number;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  helpful: number;
};

export type Product = {
  slug: string;
  name: string;
  brand: string; // brand slug
  category: string; // category slug
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  badge?: "Best Seller" | "New" | "Exclusive" | "Limited" | "Hot Deal";
  highlights: string[];
  description: string;
  specs: { label: string; value: string }[];
  colors?: { name: string; hex: string }[];
  sizes?: string[];
  stock: number;
  seller: string;
  delivery: string;
  hue: number;
  tags: string[];
  image?: string;
  images?: string[];
  faqs?: { q: string; a: string }[];
  returnPolicy?: string;
  warranty?: string;
};

export type Banner = {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  hue: number;
  size: "lg" | "md" | "sm";
  image?: string;
};

export type Offer = {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: string;
  expires: string;
};

export type Order = {
  id: string;
  date: string;
  status: "Processing" | "Shipped" | "Out for Delivery" | "Delivered" | "Cancelled";
  total: number;
  items: { slug: string; qty: number }[];
  tracking?: { step: string; date: string; done: boolean }[];
};

export type Address = {
  id: string;
  label: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postal: string;
  country: string;
  phone: string;
  default?: boolean;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  date: string;
  type: "order" | "promo" | "system";
  read: boolean;
};
