import { createContext, useContext, useState, type ReactNode } from "react";

type Ctx = { count: number; add: () => void; wish: Set<string>; toggleWish: (n: string) => void };
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const [wish, setWish] = useState<Set<string>>(new Set());
  return (
    <CartCtx.Provider
      value={{
        count,
        add: () => setCount((c) => c + 1),
        wish,
        toggleWish: (n) =>
          setWish((s) => {
            const x = new Set(s);
            if (x.has(n)) x.delete(n);
            else x.add(n);
            return x;
          }),
      }}
    >
      {children}
    </CartCtx.Provider>
  );
}
export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("CartProvider missing");
  return c;
}
