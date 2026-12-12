import { orderUnit, packPrice } from "@/lib/pricing";
import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle } from "lucide-react";
import { useCart } from "@/lib/cart";
import { getProductPrice } from "@/lib/menu";

export function CartDrawer() {
  const { items, count, isCartOpen, closeCart, updateWeight, updateQuantity, removeItem, clearCart, openCheckout } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-chocolate/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-label="Shopping Cart"
        aria-modal="true"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-card shadow-2xl transition-transform duration-300 animate-fade-in"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-6">
          <div className="flex items-center gap-2">
            <ShoppingBag className="size-5 text-primary" />
            <h2 className="font-serif text-2xl font-semibold text-chocolate">Your Cart</h2>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {count}
            </span>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="flex size-9 items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-secondary text-primary mb-4">
              <ShoppingBag className="size-8" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-chocolate">Your cart is empty</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              Explore our handmade sweets, savouries, pickles and podis from Warangal.
            </p>
            <Link
              to="/shop"
              onClick={closeCart}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-chocolate"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 divide-y divide-border">
              {items.map((item) => {
                const rate = getProductPrice(item.name) ?? item.price;
                const unit = orderUnit(rate, item.weight);
                return (
                  <div key={`${item.name}-${item.weight}`} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-20 shrink-0 rounded-2xl object-cover border border-border"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-semibold text-chocolate text-base leading-tight">{item.name}</h4>
                          <button
                            onClick={() => removeItem(item.name, item.weight)}
                            aria-label={`Remove ${item.name}`}
                            className="text-muted-foreground hover:text-destructive transition-colors p-1"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                          {getProductPrice(item.name)?.endsWith("/kg") ? (
                            <select
                              aria-label={`Weight for ${item.name}`}
                              value={item.weight}
                              onChange={(event) => updateWeight(item.name, item.weight, event.target.value)}
                              className="rounded-full border border-border bg-secondary px-3 py-1.5 font-medium text-chocolate"
                            >
                              {item.weight === "250g" && <option disabled value="250g">250 g</option>}
                              <option value="1kg">1 kg</option>
                              <option value="500g">500 g</option>
                            </select>
                          ) : (
                            <span>{unit.endsWith("g") ? "Weight: " : "Unit: "}{unit}</span>
                          )}
                          <span className="font-semibold tabular-nums text-primary" aria-live="polite">
                            {packPrice(rate, item.weight) || "Price on request"}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center rounded-full border border-border bg-secondary p-0.5">
                          <button
                            onClick={() => updateQuantity(item.name, item.weight, -1)}
                            aria-label="Decrease quantity"
                            className="flex size-7 items-center justify-center rounded-full hover:bg-card text-chocolate"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-chocolate">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.name, item.weight, 1)}
                            aria-label="Increase quantity"
                            className="flex size-7 items-center justify-center rounded-full hover:bg-card text-chocolate"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="border-t border-border bg-secondary/50 p-6 space-y-3">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Items: {count}</span>
                <button
                  onClick={clearCart}
                  className="hover:text-destructive underline cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  closeCart();
                  openCheckout();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-card hover:bg-chocolate transition-all hover:shadow-lift cursor-pointer"
              >
                Proceed to Checkout
              </button>
              <p className="text-center text-[11px] text-muted-foreground">
                Enter delivery address & generate official WhatsApp order summary.
              </p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
