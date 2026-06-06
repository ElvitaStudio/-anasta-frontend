export type Availability =
  | "in_stock"
  | "low_stock"
  | "preorder"
  | "out_of_stock";

export type Product = {
  id: number;
  title: string;
  brand: string;
  price_rub: number;
  image_url: string;
  images?: string[];
  availability: Availability;
  description: string;
  category?: string;
  subcategory?: string;
};

export type CartLine = { productId: number; quantity: number };

export type Review = {
  id: number;
  created_at: string;
  author_name: string;
  body: string;
  rating: number;
};

export type OrderStatus =
  | "new"
  | "processing"
  | "paid"
  | "shipped"
  | "completed";
