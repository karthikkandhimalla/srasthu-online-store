import { packPrice } from "@/lib/pricing";
import { useState } from "react";
import { Heart, Plus, Check, Eye } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { getProductPrice } from "@/lib/menu";

export function ProductCard({
  name,
  desc,
  image,
  category,
  price,
}: {
  name: string;
  desc: string;
  image: string;
  category: string;
  price?: string;
}) {
  const { addItem, wish, toggleWish, setPreviewProduct } = useCart();
  const [selectedWeight, setSelectedWeight] = useState("1kg");
  const [isAdded, setIsAdded] = useState(false);
  const liked = wish.has(name);
  const displayPrice = price ?? getProductPrice(name);

  const handleAdd = () => {
    addItem({
      name,
      category,
      image,
      weight: selectedWeight,
      ...(displayPrice ? { price: displayPrice } : {}),
    });
    setIsAdded(true);
    toast.success(`${name} (${selectedWeight}) added to cart`);
    setTimeout(() => setIsAdded(false), 1200);
  };

  const handleQuickView = () => {
    setPreviewProduct({
      name,
      category,
      image,
      weight: selectedWeight,
      quantity: 1,
      ...(displayPrice ? { price: displayPrice } : {}),
    });
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
        />
        <span className="absolute top-3 left-3 rounded-full bg-secondary/90 backdrop-blur-xs px-3 py-1 text-[11px] font-semibold tracking-wider text-primary uppercase shadow-xs">
          {category}
        </span>

        {/* Quick view button - always accessible on mobile, hover-reveal on desktop */}
        <button
          type="button"
          aria-label={`Quick view ${name}`}
          onClick={handleQuickView}
          className="absolute bottom-3 left-3 flex size-9 items-center justify-center rounded-full bg-secondary/95 backdrop-blur-xs text-chocolate opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 hover:bg-secondary hover:scale-105 shadow-xs cursor-pointer"
        >
          <Eye className="size-4" />
        </button>

        {/* Wishlist toggle */}
        <button
          type="button"
          aria-label={`Wishlist ${name}`}
          onClick={() => toggleWish(name)}
          className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-secondary/95 backdrop-blur-xs text-primary transition-all duration-300 hover:bg-secondary hover:scale-110 active:scale-125 shadow-xs cursor-pointer"
        >
          <Heart className={`size-4 transition-transform ${liked ? "fill-primary scale-110" : ""}`} />
        </button>
      </div>

      {/* Card Details */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="font-serif text-xl sm:text-2xl leading-tight font-semibold text-chocolate group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{desc}</p>

        {/* Price & Weight Selection */}
        <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-border/60">
          {displayPrice ? (
            <span className="text-sm font-bold text-primary">{packPrice(displayPrice, selectedWeight)}</span>
          ) : (
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">Price on request</span>
          )}
          <select
            aria-label={`Weight for ${name}`}
            value={selectedWeight}
            onChange={(e) => setSelectedWeight(e.target.value)}
            className="rounded-full border border-input bg-secondary px-3 py-1.5 text-xs font-semibold text-chocolate focus:border-primary focus:outline-none transition-colors cursor-pointer"
          >
            <option value="1kg">1 kg</option>
            <option value="500g">500g</option>
          </select>
        </div>

        {/* Add to Cart button */}
        <button
          type="button"
          onClick={handleAdd}
          className={`mt-4 inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition-all duration-300 cursor-pointer ${
            isAdded
              ? "bg-emerald-600 text-white shadow-xs"
              : "bg-primary text-primary-foreground hover:bg-chocolate shadow-card hover:shadow-lift"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="size-4 animate-scale-in" /> Added to Cart
            </>
          ) : (
            <>
              <Plus className="size-4" /> Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  );
}
