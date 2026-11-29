import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote, MessageCircle } from "lucide-react";
import { categories, contact } from "@/lib/menu";
import { img, categoryImage } from "@/lib/images";
import { ProductCard } from "@/components/site/ProductCard";
import { InstagramReelsSection } from "@/components/site/InstagramReelsSection";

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

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <span className="size-1.5 rotate-45 bg-accent" />
      <p className="text-xs font-semibold tracking-[0.28em] text-accent uppercase">{children}</p>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="flex items-center justify-center gap-3 py-6 text-gold opacity-60">
      <span className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent via-gold to-gold" />
      <span className="text-xs">✦</span>
      <span className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent via-gold to-gold" />
    </div>
  );
}

function Index() {
  return (
    <main>
      {/* Hero Section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pt-12 pb-20 lg:grid-cols-[1fr_1.1fr] lg:pt-20">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-3 rounded-full border border-primary/30 bg-secondary px-4 py-1.5 text-xs font-bold tracking-[0.3em] text-primary shadow-xs">
            <span className="size-1.5 rotate-45 bg-primary" /> ESTD. 1998
          </span>

          <h1 className="mt-6 text-5xl leading-[1.03] font-semibold text-chocolate md:text-7xl font-serif">
            The Legacy of <em className="text-primary not-italic">Homemade</em> Goodness
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Discover authentic homemade sweets, traditional savouries, sun-cured pickles and handcrafted delicacies prepared with pure ghee and generational recipes.
          </p>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-chocolate hover:shadow-lift"
            >
              Explore Our Collection <ArrowRight className="size-4" />
            </Link>
            <a
              href="#story"
              className="inline-flex items-center gap-2 rounded-full border border-chocolate/30 px-7 py-4 text-sm font-semibold text-chocolate transition-all duration-300 hover:bg-secondary hover:border-chocolate"
            >
              Discover Our Story
            </a>
          </div>

          <dl className="mt-12 flex gap-10 border-t border-border pt-6">
            <div>
              <dt className="text-xs tracking-wider text-muted-foreground uppercase font-medium">Since</dt>
              <dd className="font-serif text-3xl font-semibold text-chocolate">1998</dd>
            </div>
            <div>
              <dt className="text-xs tracking-wider text-muted-foreground uppercase font-medium">Menu</dt>
              <dd className="font-serif text-3xl font-semibold text-chocolate">
                {categories.reduce((n, c) => n + c.items.length, 0)}+ items
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-wider text-muted-foreground uppercase font-medium">From</dt>
              <dd className="font-serif text-3xl font-semibold text-chocolate">{contact.city}</dd>
            </div>
          </dl>
        </div>

        <div className="relative animate-fade-in">
          <div className="absolute -inset-4 -z-10 rotate-2 rounded-[2.5rem] bg-primary/15 transition-transform duration-700 hover:rotate-1" />
          <div className="overflow-hidden rounded-[2rem] shadow-lift border border-border/60">
            <img
              src={img.hero}
              alt="A spread of Srasthu homemade sweets, snacks and pickles"
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-103"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card/95 backdrop-blur-md px-5 py-4 shadow-card md:block animate-fade-up">
            <p className="font-serif text-xl font-semibold text-chocolate">Live Counter</p>
            <p className="text-xs font-medium text-primary">Everyday from 4 PM</p>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Categories */}
      <section className="bg-secondary/70 py-20 border-y border-border/50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Shop by category</Eyebrow>
              <h2 className="mt-1 font-serif text-4xl font-semibold text-chocolate md:text-5xl">
                From our kitchen to yours
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-chocolate hover:underline transition-colors"
            >
              View full menu <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.id}
                to="/shop"
                hash={c.id === "bulk" ? "bulk-orders" : c.id}
                className="group relative overflow-hidden rounded-3xl shadow-card border border-border/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <img
                  src={categoryImage[c.id]}
                  alt={c.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/90 via-chocolate/20 to-transparent transition-opacity group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-serif text-2xl font-semibold text-primary-foreground leading-tight">
                    {c.id === "bulk" ? "Bulk Orders" : c.id === "premium" ? "Premium Sweets" : c.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-primary-foreground/80">
                    {c.items.length} items{" "}
                    <ArrowRight className="size-3 transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <Eyebrow>Bestsellers</Eyebrow>
        <h2 className="mt-1 font-serif text-4xl font-semibold text-chocolate md:text-5xl">
          Loved in every home
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bestsellers.map((p) => (
            <ProductCard key={p.name} {...p} />
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Instagram Reels Section with Inline HTML5 Video Playback */}
      <InstagramReelsSection />

      {/* Bulk Orders Banner */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-accent text-accent-foreground shadow-card">
          <img
            src={categoryImage.bulk}
            alt=""
            loading="lazy"
            className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover md:block"
          />
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-r from-accent to-transparent md:block" />
          <div className="relative max-w-xl p-10 md:p-16">
            <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">Special bulk orders</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight font-semibold md:text-5xl">
              Festivals, weddings & celebrations
            </h2>
            <p className="mt-4 text-accent-foreground/85 leading-relaxed">
              Bengali sweets, premium Bengali sweets and our Junnu varieties are prepared on bulk order. Tell us your occasion and required quantity.
            </p>
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hi Srasthu, I'd like to enquire about a bulk order.")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-chocolate transition-transform duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle className="size-4" /> Enquire for Bulk Orders
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <Eyebrow>Kind words</Eyebrow>
        <h2 className="mt-1 font-serif text-4xl font-semibold text-chocolate md:text-5xl">
          From our customers
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <figure key={i} className="rounded-3xl border border-dashed border-primary/40 bg-card p-8">
              <Quote className="size-8 text-primary/40" />
              <blockquote className="mt-4 font-serif text-xl text-chocolate/60 italic">
                Customer review placeholder — a real review will appear here.
              </blockquote>
              <figcaption className="mt-6 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Placeholder review {i}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
