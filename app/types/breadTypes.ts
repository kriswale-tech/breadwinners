export interface Option {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
  includes?: string[];
  discount: number;
}

export type Category = "Signature" | "Combo Packages" | "Killer Deals";

export interface BreadType {
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: Category;
  description: string;
  includes?: string[];
  featured: boolean;
  discount: number;
  options?: Option[];
}
