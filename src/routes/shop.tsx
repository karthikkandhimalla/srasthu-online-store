import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { categories, contact, liveCounter } from "@/lib/menu";
import { categoryImage } from "@/lib/images";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Full Menu | Srasthu – Swagruha Foods" },
      { name: "description", content: "Sweets, home food, namkeen, pickles, podi, Bengali sweets and bulk orders from Srasthu." },
      { property: "og:title", content: "Full Menu | Srasthu – Swagruha Foods" },
      { property: "og:description", content: "Every homemade item on the Srasthu menu." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const regular = categories.filter((c) => !c.bulkOnly);
  const bulk = categories.filter((c) => c.bulkOnly);
  return (
    <main className="mx-auto max-w-7xl px-6 py-14">
      <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">Shop all</p>
      <h1 className="mt-2 text-5xl font-semibold text-chocolate md:text-6xl">Our full menu</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">Prices and weights on request — message us on WhatsApp to order.</p>
      <div className="mt-12 space-y-16">
        {regular.map((c) => <CategoryBlock key={c.id} id={c.id} c={c} />)}
      </div>
      <section className="mt-16 rounded-3xl border border-border bg-secondary p-8">
        <h2 className="text-3xl font-semibold text-chocolate">Live Counter <span className="text-primary">· Everyday from 4 PM</span></h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {liveCounter.map((l) => (
            <li key={l.name} className="rounded-2xl bg-card p-4"><p className="font-semibold text-chocolate">{l.name}</p><p className="text-sm text-primary">{l.price}</p></li>
          ))}
        </ul>
      </section>
      <div id="bulk-orders" className="mt-20 scroll-mt-32">
        <h2 className="text-4xl font-semibold text-chocolate md:text-5xl">Prepared only on bulk orders</h2>
        <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground"><MessageCircle className="size-4" /> Enquire for Bulk Orders</a>
        <div className="mt-12 space-y-16">
          {bulk.map((c) => <CategoryBlock key={c.id} id={c.id} c={c} />)}
        </div>
      </div>
    </main>
  );
}

function CategoryBlock({ id, c }: { id: string; c: (typeof categories)[number] }) {
  return (
    <section id={id} className="grid scroll-mt-32 gap-8 md:grid-cols-[280px_1fr]">
      <div>
        <img src={categoryImage[c.id]} alt={c.name} loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-card" />
      </div>
      <div>
        <h2 className="text-3xl font-semibold text-chocolate">{c.name}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.items.map((i) => (
            <li key={i} className="rounded-2xl border border-border bg-card px-4 py-3 font-medium text-chocolate transition-colors hover:border-primary">{i}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
