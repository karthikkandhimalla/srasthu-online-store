import { calculateLine, currency, orderUnit } from "@/lib/pricing";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Plus, Search } from "lucide-react";
import { WeightSelect } from "@/components/site/WeightSelect";
import { type Category, categories, contact, getProductPrice, liveCounter } from "@/lib/menu";
import { categoryImage } from "@/lib/images";
import { useCart } from "@/lib/cart";
import { toast } from "sonner";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Full Menu | Sri Rasthu – Swagruha Foods" },
      { name: "description", content: "Sweets, home food, namkeen, pickles, podi, Bengali sweets and bulk orders from Sri Rasthu." },
      { property: "og:title", content: "Full Menu | Sri Rasthu – Swagruha Foods" },
      { property: "og:description", content: "Every homemade item on the Sri Rasthu menu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { addItem, setPreviewProduct } = useCart();
  const [filterQuery, setFilterQuery] = useState("");

  const [weights, setWeights] = useState<Record<string, string>>({});

  const regular = categories.filter((c) => !c.bulkOnly);
  const bulk = categories.filter((c) => c.bulkOnly);

  const trimmedQuery = filterQuery.trim().toLowerCase();

  const handleQuickAdd = (itemName: string, categoryName: string, categoryId: string, explicitPrice?: string) => {
    const price = explicitPrice ?? getProductPrice(itemName);
    addItem({
      name: itemName,
      category: categoryName,
      image: categoryImage[categoryId as keyof typeof categoryImage] || "/favicon.png",
      weight: orderUnit(price, weights[itemName]),
      ...(price ? { price } : {}),
    });
    toast.success(`${itemName} (${orderUnit(price, weights[itemName])}) added to cart`);
  };

  const handlePreview = (itemName: string, categoryName: string, categoryId: string) => {
    const price = getProductPrice(itemName);
    setPreviewProduct({
      name: itemName,
      category: categoryName,
      image: categoryImage[categoryId as keyof typeof categoryImage] || "/favicon.png",
      weight: orderUnit(price, weights[itemName]),
      quantity: 1,
      ...(price ? { price } : {}),
    });
  };

  function renderMenuItem(name: string, category: Category) {
    const rate = getProductPrice(name);
    const weighted = rate?.endsWith("/kg");
    const weight = weights[name] ?? "1kg";
    const { amount } = calculateLine(rate, weight, 1);
    const price = weighted && amount !== null ? currency.format(amount) : rate;

    return (
      <li
        key={name}
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card px-3 py-3 transition-colors hover:border-primary/60"
      >
        <button
          type="button"
          onClick={() => handlePreview(name, category.name, category.id)}
          className="min-w-0 flex-[1_0_7rem] cursor-pointer text-left text-sm font-semibold leading-snug text-chocolate hover:text-primary"
        >
          {name}
        </button>
        <div className="ml-auto flex items-center gap-2">
          {weighted && (
            <WeightSelect
              name={name}
              weight={weight}
              onChange={(value) => setWeights((prev) => ({ ...prev, [name]: value }))}
            />
          )}
          <span
            aria-live="polite"
            className="border-l border-border pl-2 text-sm font-bold tabular-nums text-primary"
          >
            {price}
          </span>
          <button
            type="button"
            onClick={() => handleQuickAdd(name, category.name, category.id, rate)}
            aria-label={category.bulkOnly ? `Order ${name}` : `Add ${name} to cart`}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </li>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-12 md:py-16">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="size-1.5 rotate-45 bg-accent" />
            <p className="text-xs font-semibold tracking-[0.28em] text-accent uppercase">Authentic Telugu Delicacies</p>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-chocolate md:text-6xl">Our Full Menu</h1>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-muted-foreground">
            Handcrafted homemade delicacies — order online or message our kitchen on WhatsApp.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-chocolate">
            <strong>Note:</strong> Prices may vary with the season and the availability of raw
            materials. Please confirm prices when placing your order.
          </p>
        </div>

        {/* In-page filter search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="search"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder="Filter menu items..."
            className="w-full rounded-full border border-border bg-card py-2.5 pl-10 pr-4 text-sm font-medium text-chocolate placeholder:text-muted-foreground focus:border-primary focus:outline-none shadow-xs"
          />
        </div>
      </div>

      {/* Category Navigation Pills (Sticky on mobile/desktop) */}
      <div className="sticky top-14 sm:top-16 md:top-20 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 bg-background/95 backdrop-blur-md border-b border-border/80 overflow-x-auto flex items-center gap-2 no-scrollbar">
        {regular.map((c) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className="shrink-0 rounded-full border border-border bg-card px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-chocolate hover:border-primary hover:text-primary transition-colors shadow-xs"
          >
            {c.name}
          </a>
        ))}
        <a
          href="#live-counter"
          className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
        >
          Live Counter (4 PM)
        </a>
        <a
          href="#bulk-orders"
          className="shrink-0 rounded-full border border-accent/30 bg-accent/10 px-3.5 sm:px-4 py-1.5 text-xs font-semibold text-accent hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          Bulk Orders
        </a>
      </div>

      {/* Categories blocks */}
      <div className="mt-8 sm:mt-12 space-y-12 sm:space-y-16 md:space-y-20">
        {regular.map((c) => {
          const filteredItems = trimmedQuery
            ? c.items.filter((item) => item.toLowerCase().includes(trimmedQuery))
            : c.items;

          if (trimmedQuery && filteredItems.length === 0) return null;

          return (
            <section
              key={c.id}
              id={c.id}
              className="grid scroll-mt-32 sm:scroll-mt-36 gap-6 sm:gap-8 md:grid-cols-[280px_1fr] pt-4"
            >
              <div>
                <div className="md:sticky md:top-36 overflow-hidden rounded-2xl sm:rounded-3xl border border-border bg-card shadow-card group">
                  <img
                    src={categoryImage[c.id]}
                    alt={c.name}
                    loading="lazy"
                    className="aspect-[21/9] sm:aspect-[16/9] md:aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="p-3 sm:p-4 bg-card/90">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-chocolate">{c.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{filteredItems.length} items</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-chocolate">{c.name}</h2>
                  <span className="text-xs font-medium text-muted-foreground">{c.items.some((item) => getProductPrice(item)?.endsWith("/kg")) && "Standard packs: 1 kg, 500 g, 250 g"}</span>
                </div>

                <ul className="mt-4 sm:mt-5 grid gap-2.5 sm:gap-3 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
                  {filteredItems.map((itemName) => renderMenuItem(itemName, c))}
                </ul>
              </div>
            </section>
          );
        })}
      </div>

      {/* Live counter */}
      <section id="live-counter" className="mt-20 scroll-mt-36 rounded-3xl border border-border bg-secondary/80 p-8 shadow-card">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/70 pb-4">
          <h2 className="font-serif text-3xl font-semibold text-chocolate">
            Live Counter <span className="text-primary not-italic text-2xl font-sans">· Everyday from 4 PM</span>
          </h2>
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Fresh Hot Preparations</p>
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {liveCounter.map((l) => (
            <li
              key={l.name}
              className="flex flex-col justify-between rounded-2xl border border-border/60 bg-card p-4.5 shadow-xs transition-transform hover:-translate-y-0.5"
            >
              <p className="font-semibold text-chocolate text-base">{l.name}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-bold text-primary">{l.price}</span>
                <button
                  type="button"
                  onClick={() => handleQuickAdd(l.name, "Live Counter", "sweets", l.price)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-chocolate hover:text-primary"
                >
                  <Plus className="size-3.5" /> Order
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Bulk orders */}
      <div id="bulk-orders" className="mt-24 scroll-mt-36">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-border pb-6">
          <div>
            <h2 className="font-serif text-4xl font-semibold text-chocolate md:text-5xl">
              Prepared for Bulk & Event Orders
            </h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-lg">
              Fresh Bengali sweets, authentic Junnu varieties and custom gift hampers prepared specially for weddings, poojas and family celebrations.
            </p>
          </div>
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Namaste Sri Rasthu, I'd like to enquire about bulk/event orders.")}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-card hover:bg-chocolate transition-all shrink-0"
          >
            <MessageCircle className="size-4" /> Enquire for Bulk Orders
          </a>
        </div>

        <div className="mt-12 space-y-16">
          {bulk.map((c) => (
            <section key={c.id} id={c.id} className="grid scroll-mt-36 gap-8 md:grid-cols-[280px_1fr]">
              <div>
                <img
                  src={categoryImage[c.id]}
                  alt={c.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full rounded-3xl object-cover shadow-card"
                />
              </div>
              <div>
                <h3 className="font-serif text-3xl font-semibold text-chocolate">{c.name}</h3>
                <p className="text-xs font-medium text-accent mt-1 uppercase tracking-wider">
                  {c.note || "Available on pre-order only"}
                </p>
                <ul className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {c.items.map((itemName) => renderMenuItem(itemName, c))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
