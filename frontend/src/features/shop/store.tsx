import { useState, type ReactNode } from "react";
import { demoProducts } from "../../data/demo";
import { clampQuantity } from "./rules";
import { ShopContext } from "./context/shop-context";

export function ShopProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(demoProducts);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [notice, notify] = useState("");
  const [paid, setPaid] = useState(false);
  function setQuantity(id: string, quantity: number) {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    setCart((old) => ({
      ...old,
      [id]: clampQuantity(quantity, product.stock),
    }));
    setPaid(false);
  }
  function add(id: string, quantity = 1) {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    setCart((old) => ({
      ...old,
      [id]: clampQuantity((old[id] ?? 0) + quantity, product.stock),
    }));
    notify(`${product.name} añadido a tu pedido`);
    setPaid(false);
  }
  return (
    <ShopContext.Provider
      value={{
        products,
        setProducts,
        cart,
        setQuantity,
        add,
        notice,
        notify,
        paid,
        setPaid,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}
