import { Heart, Plus } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";

export function ProductCard({ name, desc, image, category }: { name: string; desc: string; image: string; category: string }) {
  const { add, wish, toggleWish } = useCart();
  const liked = wish.has(name);
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-square overflow-hidden">
        <img src={image} alt={name} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute top-3 left-3 rounded-full bg-secondary/90 px-3 py-1 text-[11px] font-semibold tracking-wider text-primary uppercase">{category}</span>
        <button aria-label={`Wishlist ${name}`} onClick={() => toggleWish(name)} className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-secondary/90 text-primary transition-colors hover:bg-secondary">
          <Heart className={`size-4 ${liked ? "fill-primary" : ""}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl leading-tight font-semibold text-chocolate">{name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-primary">Price on request</span>
          <select aria-label={`Weight for ${name}`} className="rounded-full border border-input bg-secondary px-3 py-1.5 text-xs font-medium">
            <option>Select weight</option>
          </select>
        </div>
        <button onClick={() => { add(); toast.success(`${name} added to cart`); }} className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-chocolate">
          <Plus className="size-4" /> Add to Cart
        </button>
      </div>
    </article>
  );
}
