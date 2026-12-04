import type { Product } from "../../data/demo";
export const money = (value: number) =>
  new Intl.NumberFormat("es-VE", { style: "currency", currency: "USD" }).format(
    value,
  );
export const clampQuantity = (quantity: number, stock: number) =>
  Math.min(
    Math.max(Math.floor(Number.isFinite(quantity) ? quantity : 0), 0),
    stock,
  );
export const unitPrice = (product: Product, quantity: number) =>
  quantity >= 12 ? product.wholesale : product.price;
export const canAssignDelivery = (active: number) => active < 2;
