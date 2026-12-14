import { orderUnit, packPrice, packWeights } from "@/lib/pricing";
import { useState, useEffect } from "react";
import { X, Plus, Minus, Heart, ShoppingBag, MessageCircle } from "lucide-react";
import { useCart, type CartItem } from "@/lib/cart";
import { toast } from "sonner";
import { contact } from "@/lib/menu";

export function QuickViewModal() {
  const { previewProduct, setPreviewProduct, addItem, wish, toggleWish, openCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState("1kg");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (previewProduct) {
      setSelectedWeight(packWeights.includes(previewProduct.weight) ? previewProduct.weight : "1kg");
      setQuantity(1);
    }
  }, [previewProduct]);

  if (!previewProduct) return null;

  const unit = orderUnit(previewProduct.price, selectedWeight);
  const isLiked = wish.has(previewProduct.name);

  const handleAddToCart = () => {
    addItem(
      {
        name: previewProduct.name,
        category: previewProduct.category,
        image: previewProduct.image,
        weight: unit,
        ...(previewProduct.price ? { price: previewProduct.price } : {}),
      },
      quantity
    );
    toast.success(`${previewProduct.name} (${unit}) added to cart`);
    setPreviewProduct(null);
    openCart();
  };

  const handleWhatsAppInquiry = () => {
    const text = encodeURIComponent(
      `Namaste Sri Rasthu, I am inquiring about: ${previewProduct.name} (${unit}) x ${quantity}. Please share availability and details.`
    );
    window.open(`https://wa.me/${contact.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-chocolate/50 backdrop-blur-xs transition-opacity"
        onClick={() => setPreviewProduct(null)}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-label="Quick Product View"
        aria-modal="true"
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-2xl animate-scale-in"
      >
        <button
          onClick={() => setPreviewProduct(null)}
          aria-label="Close dialog"
          className="absolute top-4 right-4 z-20 flex size-9 items-center justify-center rounded-full bg-secondary/80 text-chocolate hover:bg-secondary transition-colors"
        >
          <X className="size-5" />
        </button>

        <div className="grid gap-6 sm:grid-cols-[220px_1fr] items-center">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-border">
            <img
              src={previewProduct.image}
              alt={previewProduct.name}
              className="size-full object-cover"
            />
            <span className="absolute top-2 left-2 rounded-full bg-secondary/90 px-2.5 py-0.5 text-[10px] font-semibold text-primary uppercase">
              {previewProduct.category}
            </span>
          </div>

          <div className="flex flex-col">
            <h3 className="font-serif text-3xl font-semibold text-chocolate leading-tight">
              {previewProduct.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-primary">
              {packPrice(previewProduct.price, selectedWeight) || "Price on request"}
            </p>
            <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
              Handcrafted in traditional copper vessels using authentic Warangal recipes, pure ghee, and natural ingredients.
            </p>

            {/* Weight selector */}
            {unit === selectedWeight && (
              <div className="mt-4">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Select Packing Size
                </label>
                <div className="mt-1.5 flex gap-2">
                  {packWeights.map((wt) => (
                    <button
                      key={wt}
                      type="button"
                      onClick={() => setSelectedWeight(wt)}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                        selectedWeight === wt
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "border border-border bg-secondary text-chocolate hover:border-primary"
                      }`}
                    >
                      {wt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity stepper */}
            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center rounded-full border border-border bg-secondary p-0.5">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex size-7 items-center justify-center rounded-full hover:bg-card text-chocolate"
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-bold text-chocolate">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex size-7 items-center justify-center rounded-full hover:bg-card text-chocolate"
                >
                  <Plus className="size-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWish(previewProduct.name)}
                className="flex size-9 items-center justify-center rounded-full border border-border bg-secondary text-primary hover:bg-card transition-colors"
                aria-label="Toggle wishlist"
              >
                <Heart className={`size-4 ${isLiked ? "fill-primary" : ""}`} />
              </button>
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex flex-col gap-2">
              <button
                onClick={handleAddToCart}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-chocolate"
              >
                <ShoppingBag className="size-4" /> Add to Cart
              </button>
              <button
                onClick={handleWhatsAppInquiry}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-600/30 text-emerald-700 py-2.5 text-xs font-semibold hover:bg-emerald-50 transition-colors"
              >
                <MessageCircle className="size-4" /> Enquire on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
