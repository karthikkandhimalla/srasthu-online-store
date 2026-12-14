import { useEffect, useState, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Search, X, ArrowRight, Plus } from "lucide-react";
import { useCart } from "@/lib/cart";
import { categories, getProductPrice } from "@/lib/menu";
import { toast } from "sonner";
import { img } from "@/lib/images";

export function SearchOverlay() {
  const { isSearchOpen, closeSearch, addItem } = useCart();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) {
      setQuery("");
      return;
    }
    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen, closeSearch]);

  if (!isSearchOpen) return null;

  // Flatten all items with category info
  const allItems = categories.flatMap((cat) =>
    cat.items.map((itemName) => ({
      name: itemName,
      category: cat.name,
      categoryId: cat.id,
      price: getProductPrice(itemName),
    }))
  );

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? allItems.filter(
        (i) =>
          i.name.toLowerCase().includes(trimmed) ||
          i.category.toLowerCase().includes(trimmed)
      )
    : [];

  const handleAdd = (name: string, category: string, price?: string) => {
    addItem({
      name,
      category,
      image: img.hero,
      weight: "1kg",
      ...(price ? { price } : {}),
    });
    toast.success(`${name} added to cart`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-chocolate/60 backdrop-blur-sm transition-opacity"
        onClick={closeSearch}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-label="Search Menu"
        aria-modal="true"
        className="relative z-10 w-full max-w-2xl rounded-3xl border border-border bg-card p-6 shadow-2xl animate-scale-in"
      >
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <Search className="size-6 text-primary shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ariselu, kaju kathli, pickles, podi..."
            className="flex-1 bg-transparent text-lg font-medium text-chocolate outline-none placeholder:text-muted-foreground"
          />
          <button
            onClick={closeSearch}
            aria-label="Close search"
            className="flex size-9 items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Results / Suggestions */}
        <div className="mt-4 max-h-[60vh] overflow-y-auto pr-1">
          {trimmed === "" ? (
            <div className="py-8 text-center">
              <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                Popular Searches
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {["Ariselu", "Kaju Kathli", "Bellam Gavvalu", "Mamidi Kaya Pickle", "Karivepaku Karam", "Sununda", "Gulab Jamun"].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-border bg-secondary px-3.5 py-1.5 text-xs font-medium text-chocolate hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-xl font-semibold text-chocolate">No matching delicacies found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try searching by item name or category like "Sweets" or "Pickles".
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              <p className="pb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {results.length} result{results.length > 1 ? "s" : ""} found
              </p>
              {results.slice(0, 20).map((r) => (
                <div
                  key={`${r.name}-${r.category}`}
                  className="flex items-center justify-between gap-4 py-3 first:pt-2 last:pb-0 group"
                >
                  <div className="flex-1">
                    <h4 className="font-semibold text-chocolate text-base group-hover:text-primary transition-colors">
                      {r.name}
                    </h4>
                    <span className="inline-block text-[11px] font-medium text-primary/80 uppercase tracking-wider">
                      {r.category}
                    </span>
                    {r.price && (
                      <span className="ml-2 inline-block text-xs font-bold text-primary">
                        {r.price}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleAdd(r.name, r.category, r.price)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-chocolate hover:bg-primary hover:text-primary-foreground transition-colors"
                    >
                      <Plus className="size-3.5" /> Add
                    </button>
                    <Link
                      to="/shop"
                      hash={r.categoryId}
                      onClick={closeSearch}
                      className="inline-flex size-8 items-center justify-center rounded-full hover:bg-muted text-muted-foreground hover:text-primary"
                    >
                      <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
