import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { X, Heart, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { getProductPrice } from "@/lib/menu";
import { toast } from "sonner";
import { img } from "@/lib/images";

export function WishlistDrawer() {
  const { wish, toggleWish, isWishlistOpen, closeWishlist, addItem, openCart } = useCart();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWishlist();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isWishlistOpen, closeWishlist]);

  if (!isWishlistOpen) return null;

  const wishlistArray = Array.from(wish);

  const handleMoveToCart = (name: string) => {
    const price = getProductPrice(name);
    addItem({
      name,
      category: "Specialties",
      image: img.hero,
      weight: "500g",
      ...(price ? { price } : {}),
    });
    toggleWish(name);
    toast.success(`${name} moved to cart`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-chocolate/40 backdrop-blur-xs transition-opacity duration-300"
        onClick={closeWishlist}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-label="Wishlist"
        aria-modal="true"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-card shadow-2xl transition-transform duration-300 animate-fade-in"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-6">
          <div className="flex items-center gap-2">
            <Heart className="size-5 fill-primary text-primary" />
            <h2 className="font-serif text-2xl font-semibold text-chocolate">Your Favorites</h2>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
              {wish.size}
            </span>
          </div>
          <button
            onClick={closeWishlist}
            aria-label="Close wishlist"
            className="flex size-9 items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Content */}
        {wishlistArray.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-secondary text-primary mb-4">
              <Heart className="size-8" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-chocolate">No favorites saved</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-xs">
              Click the heart icon on any product or sweet to save it for later.
            </p>
            <Link
              to="/shop"
              onClick={closeWishlist}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-chocolate"
            >
              Browse Delicacies
            </Link>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-border">
            {wishlistArray.map((name) => (
              <div key={name} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                <div className="flex-1">
                  <h4 className="font-semibold text-chocolate text-base leading-tight">{name}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{getProductPrice(name) || "Price on request"}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleMoveToCart(name)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:bg-chocolate transition-colors"
                  >
                    <Plus className="size-3.5" /> Move to Cart
                  </button>
                  <button
                    onClick={() => toggleWish(name)}
                    aria-label={`Remove ${name} from favorites`}
                    className="text-muted-foreground hover:text-destructive transition-colors p-1"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
