import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChefHat, Home, Leaf, Sparkles, Quote, MessageCircle } from "lucide-react";
import { categories, contact } from "@/lib/menu";
import { img, categoryImage } from "@/lib/images";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Srasthu – Swagruha Foods | The Legacy of Homemade Goodness" },
      { name: "description", content: "Homemade Telugu sweets, namkeen, pickles and podi from Warangal, made the traditional way since 1998." },
      { property: "og:title", content: "Srasthu – Swagruha Foods" },
      { property: "og:description", content: "The legacy of homemade goodness since 1998." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const bestsellers = [
  { name: "Ariselu", desc: "Jaggery & rice flour discs with sesame", image: img.ariselu, category: "Home Food" },
  { name: "Kajukathli", desc: "Classic cashew fudge diamonds", image: img.kaju, category: "Sweets" },
  { name: "Bellam Gavvalu", desc: "Jaggery-glazed crunchy shells", image: img.gavvalu, category: "Home Food" },
  { name: "Boondi", desc: "Crisp, spiced savoury pearls", image: img.boondi, category: "Namkeen" },
  { name: "Karivepaku Karam", desc: "Curry leaf spice powder", image: img.karivepaku, category: "Podi" },
  { name: "Mamidi Kaya Pickle", desc: "Raw mango pickle, Andhra style", image: img.mamidi, category: "Pickles" },
];

const why = [
  { icon: ChefHat, title: "Traditional Recipes", text: "Recipes passed down through generations of Telugu kitchens." },
  { icon: Home, title: "Homemade Goodness", text: "Prepared in small batches, the way it's made at home." },
  { icon: Leaf, title: "Quality Ingredients", text: "Ghee, jaggery, lentils and spices chosen with care." },
  { icon: Sparkles, title: "Authentic Flavours", text: "The familiar taste of festivals, family and home." },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">{children}</p>;
}

function Index() {
  return (
    <main>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-12 pb-20 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
        <div>
          <span className="inline-flex items-center gap-3 rounded-full border border-primary/30 bg-secondary px-4 py-1.5 text-xs font-bold tracking-[0.3em] text-primary">
            <span className="size-1.5 rotate-45 bg-primary" /> ESTD. 1998
          </span>
          <h1 className="mt-6 text-5xl leading-[1.02] font-semibold text-chocolate md:text-7xl">
            The Legacy of <em className="text-primary">Homemade</em> Goodness
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Discover authentic homemade sweets, traditional snacks, flavorful pickles and handcrafted delicacies.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/shop" className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-card transition-all hover:-translate-y-0.5 hover:bg-chocolate">
              Explore Our Collection <ArrowRight className="size-4" />
            </Link>
            <Link to="/" hash="story" className="inline-flex items-center gap-2 rounded-full border border-chocolate/30 px-7 py-4 text-sm font-semibold text-chocolate transition-colors hover:bg-secondary">
              Discover Our Story
            </Link>
          </div>
          <dl className="mt-12 flex gap-10 border-t border-border pt-6">
            <div><dt className="text-xs tracking-wider text-muted-foreground uppercase">Since</dt><dd className="font-serif text-3xl font-semibold text-chocolate">1998</dd></div>
            <div><dt className="text-xs tracking-wider text-muted-foreground uppercase">Menu</dt><dd className="font-serif text-3xl font-semibold text-chocolate">{categories.reduce((n, c) => n + c.items.length, 0)}+ items</dd></div>
            <div><dt className="text-xs tracking-wider text-muted-foreground uppercase">From</dt><dd className="font-serif text-3xl font-semibold text-chocolate">{contact.city}</dd></div>
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rotate-2 rounded-[2.5rem] bg-primary/15" />
          <img src={img.hero} alt="A spread of Srasthu homemade sweets, snacks and pickles" fetchPriority="high" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-card md:block">
            <p className="font-serif text-xl font-semibold text-chocolate">Live Counter</p>
            <p className="text-sm text-muted-foreground">Everyday from 4 PM</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-secondary py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Shop by category</Eyebrow>
              <h2 className="mt-2 text-4xl font-semibold text-chocolate md:text-5xl">From our kitchen to yours</h2>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">View full menu <ArrowRight className="size-4" /></Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            {categories.map((c) => (
              <Link key={c.id} to="/shop" hash={c.id === "bulk" ? "bulk-orders" : c.id} className="group relative overflow-hidden rounded-3xl shadow-card">
                <img src={categoryImage[c.id]} alt={c.name} loading="lazy" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-linear-to-t from-chocolate/85 via-chocolate/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="text-2xl font-semibold text-primary-foreground">{c.id === "bulk" ? "Bulk Orders" : c.id === "premium" ? "Premium Sweets" : c.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-primary-foreground/80">{c.items.length} items <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" /></p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Eyebrow>Bestsellers</Eyebrow>
        <h2 className="mt-2 text-4xl font-semibold text-chocolate md:text-5xl">Loved in every home</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bestsellers.map((p) => <ProductCard key={p.name} {...p} />)}
        </div>
      </section>

      {/* Story */}
      <section id="story" className="mx-auto max-w-7xl scroll-mt-32 px-6 py-12">
        <div className="grid overflow-hidden rounded-[2rem] bg-chocolate text-primary-foreground lg:grid-cols-2">
          <img src={img.story} alt="Hands shaping laddus in a traditional kitchen" loading="lazy" className="h-full min-h-80 w-full object-cover" />
          <div className="flex flex-col justify-center p-10 md:p-16">
            <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">Our story</p>
            <h2 className="mt-4 text-4xl leading-tight font-semibold md:text-5xl">
              Since 1998, bringing the authentic taste of homemade goodness to every home.
            </h2>
            <p className="mt-6 leading-relaxed text-primary-foreground/75">
              What began as a family kitchen in {contact.city} grew into Srasthu – Swagruha Foods. From ghee sweets to karam podulu, every batch is still made the way it always has been: by hand, with patience.
            </p>
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-chocolate transition-transform hover:-translate-y-0.5">
              About Us <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center">
        <Eyebrow>Why Srasthu</Eyebrow>
        <h2 className="mt-2 text-4xl font-semibold text-chocolate md:text-5xl">Made the way it should be</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <div key={w.title} className="rounded-3xl border border-border bg-card p-8 transition-shadow hover:shadow-card">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary"><w.icon className="size-6" /></div>
              <h3 className="mt-5 text-2xl font-semibold text-chocolate">{w.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bulk */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-accent text-accent-foreground">
          <img src={categoryImage.bulk} alt="" loading="lazy" className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover md:block" />
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-linear-to-r from-accent to-transparent md:block" />
          <div className="relative max-w-xl p-10 md:p-16">
            <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">Special bulk orders</p>
            <h2 className="mt-4 text-4xl leading-tight font-semibold md:text-5xl">Festivals, weddings & celebrations</h2>
            <p className="mt-4 text-accent-foreground/80">
              Bengali sweets, premium Bengali sweets and our Junnu varieties are prepared only on bulk order. Tell us your occasion and quantity.
            </p>
            <a href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hi Srasthu, I'd like to enquire about a bulk order.")}`} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-chocolate transition-transform hover:-translate-y-0.5">
              <MessageCircle className="size-4" /> Enquire for Bulk Orders
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 pt-20">
        <Eyebrow>Kind words</Eyebrow>
        <h2 className="mt-2 text-4xl font-semibold text-chocolate md:text-5xl">From our customers</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <figure key={i} className="rounded-3xl border border-dashed border-primary/40 bg-card p-8">
              <Quote className="size-8 text-primary/40" />
              <blockquote className="mt-4 font-serif text-xl text-chocolate/60 italic">Customer review placeholder — a real review will appear here.</blockquote>
              <figcaption className="mt-6 text-xs font-semibold tracking-wider text-muted-foreground uppercase">Placeholder review {i}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
