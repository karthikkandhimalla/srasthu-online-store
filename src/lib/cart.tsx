import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { contact, getProductPrice } from "@/lib/menu";

export type CartItem = {
  name: string;
  category: string;
  image: string;
  weight: string;
  quantity: number;
  price?: string | undefined;
};

export type CustomerInfo = {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  instructions: string;
  paymentMethod: "whatsapp_confirm" | "phonepe_advance";
};

type Ctx = {
  items: CartItem[];
  count: number;
  add: () => void;
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  removeItem: (name: string, weight: string) => void;
  updateQuantity: (name: string, weight: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
  wish: Set<string>;
  toggleWish: (name: string) => void;
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  previewProduct: CartItem | null;
  setPreviewProduct: (product: CartItem | null) => void;
  generateOrderWhatsAppUrl: (customer: CustomerInfo) => string;
};

const CartCtx = createContext<Ctx | null>(null);

const CART_STORAGE_KEY = "srasthu_cart_items";
const WISH_STORAGE_KEY = "srasthu_wishlist_items";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wish, setWish] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const saved = localStorage.getItem(WISH_STORAGE_KEY);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [previewProduct, setPreviewProduct] = useState<CartItem | null>(null);

  // Sync to localStorage
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(Array.from(wish)));
    } catch {}
  }, [wish]);

  const count = items.reduce((total, i) => total + i.quantity, 0);

  const addItem = (item: Omit<CartItem, "quantity">, qty = 1) => {
    const resolvedPrice = item.price ?? getProductPrice(item.name);
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.name === item.name && i.weight === item.weight);
      if (idx > -1) {
        const next = [...prev];
        const existing = next[idx];
        if (existing) {
          const nextPrice = resolvedPrice ?? existing.price;
          next[idx] = {
            ...existing,
            quantity: existing.quantity + qty,
            ...(nextPrice ? { price: nextPrice } : {}),
          };
        }
        return next;
      }
      return [...prev, { ...item, ...(resolvedPrice ? { price: resolvedPrice } : {}), quantity: qty }];
    });
  };

  const add = () => {
    addItem({
      name: "Traditional Sweet Assortment",
      category: "Sweets",
      image: "/favicon.png",
      weight: "500g",
    });
  };

  const removeItem = (name: string, weight: string) => {
    setItems((prev) => prev.filter((i) => !(i.name === name && i.weight === weight)));
  };

  const updateQuantity = (name: string, weight: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.name === name && i.weight === weight) {
            const nextQty = i.quantity + delta;
            return nextQty > 0 ? { ...i, quantity: nextQty } : null;
          }
          return i;
        })
        .filter((i): i is CartItem => i !== null)
    );
  };

  const clearCart = () => setItems([]);

  const toggleWish = (n: string) => {
    setWish((s) => {
      const x = new Set(s);
      if (x.has(n)) x.delete(n);
      else x.add(n);
      return x;
    });
  };

  const generateOrderWhatsAppUrl = (customer: CustomerInfo) => {
    const header = `*SRI RASTHU SWAGRUHA FOODS – NEW ORDER REQUEST*`;
    
    const custInfo = `*Customer Details:*
• Name: ${customer.name}
• Mobile: ${customer.phone}
• Address: ${customer.address}
• City: ${customer.city}
• Pincode: ${customer.pincode}`;

    const orderItems = items
      .map((item, idx) => {
        const resolvedPrice = item.price || getProductPrice(item.name);
        const priceLabel = resolvedPrice ? ` (${resolvedPrice})` : " (Price on request)";
        return `${idx + 1}. ${item.name} [${item.weight}] × ${item.quantity}${priceLabel}`;
      })
      .join("\n");

    const notes = customer.instructions.trim()
      ? `\n*Instructions:* ${customer.instructions.trim()}`
      : "";

    const paymentNote =
      customer.paymentMethod === "phonepe_advance"
        ? `*Payment Preference:* Advance Payment via PhonePe (Awaiting QR & confirmed advance amount)`
        : `*Payment Preference:* Confirm order & price via WhatsApp`;

    const footer = `\n_Note: Please confirm final pricing, item availability, and delivery charges. Thank you!_`;

    const fullMessage = `${header}\n\n${custInfo}\n\n*Order Items (${count} total):*\n${orderItems}${notes}\n\n${paymentNote}${footer}`;

    return `https://wa.me/918179503423?text=${encodeURIComponent(fullMessage)}`;
  };

  return (
    <CartCtx.Provider
      value={{
        items,
        count,
        add,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        isCheckoutOpen,
        openCheckout: () => setIsCheckoutOpen(true),
        closeCheckout: () => setIsCheckoutOpen(false),
        wish,
        toggleWish,
        isWishlistOpen,
        openWishlist: () => setIsWishlistOpen(true),
        closeWishlist: () => setIsWishlistOpen(false),
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        previewProduct,
        setPreviewProduct,
        generateOrderWhatsAppUrl,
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
