import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Product } from "../../../data/demo";

export type ShopState = {
  products: Product[];
  setProducts: Dispatch<SetStateAction<Product[]>>;
  cart: Record<string, number>;
  setQuantity: (id: string, quantity: number) => void;
  add: (id: string, quantity?: number) => void;
  notice: string;
  notify: (text: string) => void;
  paid: boolean;
  setPaid: (value: boolean) => void;
};

export const ShopContext = createContext<ShopState | null>(null);
