export interface Option {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  includes?: string[];
  discount: number;
}

export type Category = "Signature" | "Combo Packages" | "Killer Deals";

export interface BreadType {
  id: number;
  name: string;
  price: number;
  image: string;
  category: Category;
  description: string;
  includes?: string[];
  featured: boolean;
  discount: number;
  options?: Option[];
}
