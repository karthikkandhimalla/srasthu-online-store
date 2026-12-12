import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote, MessageCircle, Star } from "lucide-react";
import { categories, contact } from "@/lib/menu";
import { img, categoryImage } from "@/lib/images";
import { ProductCard } from "@/components/site/ProductCard";
import { InstagramReelsSection } from "@/components/site/InstagramReelsSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sri Rasthu – Swagruha Foods | The Legacy of Homemade Goodness" },
      { name: "description", content: "Homemade Telugu sweets, namkeen, pickles and podi from Warangal, made the traditional way since 1998." },
      { property: "og:title", content: "Sri Rasthu – Swagruha Foods" },
      { property: "og:description", content: "The legacy of homemade goodness since 1998." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const bestsellers = [
  { name: "Ariselu", desc: "Jaggery & rice flour discs with sesame", image: img.ariselu, category: "Home Food" },
  { name: "Kaju Katli", desc: "Classic cashew fudge diamonds", image: img.kaju, category: "Sweets" },
  { name: "Bellam Gavvalu", desc: "Jaggery-glazed crunchy shells", image: img.gavvalu, category: "Home Food" },
  { name: "Boondhi", desc: "Crisp, spiced savoury pearls", image: img.boondi, category: "Namkeen" },
  { name: "Karivepaku Karam", desc: "Homemade curry leaf spice powder", image: img.karivepaku, category: "Podi" },
  { name: "Mamidi Kaya Pickle", desc: "Traditional Andhra mango pickle", image: img.mamidi, category: "Pickles" },
];

// Sample testimonials for demonstration until verified customer submissions are curated
const sampleReviews = [
  {
    name: "Lakshmi Narayana",
    location: "Warangal",
    tag: "Festival Sweets",
    quote: "The Ariselu and Bellam Gavvalu brought back genuine festival memories from childhood. Pure ghee aroma in every bite.",
    rating: 5,
  },
  {
    name: "Sowmya Reddy",
    location: "Hyderabad",
    tag: "Pickles & Podi",
    quote: "Karivepaku Karam and Mamidi Kaya Pickle are staples in our home now. Fresh spices and authentic homemade taste.",
    rating: 5,
  },
  {
    name: "Venkatesh Rao",
    location: "Hanamkonda",
    tag: "Family Celebration",
    quote: "Ordered bulk sweets for our family gathering. Prompt packing, delightful taste and true Telugu swagruha quality.",
    rating: 5,
  },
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
    <div className="flex items-center justify-center gap-3 py-3 md:py-5 text-gold opacity-60">
      <span className="h-px w-10 sm:w-12 md:w-20 bg-gradient-to-r from-transparent via-gold to-gold" />
      <span className="text-xs">✦</span>
      <span className="h-px w-10 sm:w-12 md:w-20 bg-gradient-to-l from-transparent via-gold to-gold" />
    </div>
  );
}

function Index() {
  return (
    <main>
      {/* Hero Section - Compact on mobile, dual column on desktop */}
      <section className="mx-auto grid max-w-7xl items-center gap-8 lg:gap-12 px-5 sm:px-6 pt-6 pb-10 sm:pt-10 sm:pb-14 lg:grid-cols-[1fr_1.1fr] lg:pt-16 lg:pb-16">
        <div className="animate-fade-up">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-secondary px-3.5 py-1 text-xs font-bold tracking-[0.25em] text-primary shadow-xs">
              <span className="size-1.5 rotate-45 bg-primary" /> ESTD. 1998
            </span>
            {/* Live Counter Badge on Mobile */}
            <span className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              <span className="size-1.5 rounded-full bg-accent animate-pulse" /> Live Counter 4 PM
            </span>
          </div>

          <h1 className="mt-4 sm:mt-6 text-4xl sm:text-5xl leading-[1.08] sm:leading-[1.03] font-semibold text-chocolate md:text-7xl font-serif">
            The Legacy of <em className="text-primary not-italic">Homemade</em> Goodness
          </h1>

          <p className="mt-3 sm:mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-muted-foreground">
            Discover authentic homemade sweets, traditional savouries, sun-cured pickles and handcrafted delicacies prepared with pure ghee and generational recipes.
          </p>

          <div className="mt-6 sm:mt-9 flex flex-wrap gap-3 sm:gap-3.5">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold text-primary-foreground shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-chocolate hover:shadow-lift cursor-pointer"
            >
              Explore Our Collection <ArrowRight className="size-4" />
            </Link>
            <a
              href="#story"
              className="inline-flex items-center gap-2 rounded-full border border-chocolate/30 px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold text-chocolate transition-all duration-300 hover:bg-secondary hover:border-chocolate cursor-pointer"
            >
              Discover Our Story
            </a>
          </div>

          <dl className="mt-8 sm:mt-12 flex gap-8 sm:gap-10 border-t border-border pt-5 sm:pt-6">
            <div>
              <dt className="text-xs tracking-wider text-muted-foreground uppercase font-medium">Since</dt>
              <dd className="font-serif text-2xl sm:text-3xl font-semibold text-chocolate">1998</dd>
            </div>
            <div>
              <dt className="text-xs tracking-wider text-muted-foreground uppercase font-medium">Menu</dt>
              <dd className="font-serif text-2xl sm:text-3xl font-semibold text-chocolate">
                {categories.reduce((n, c) => n + c.items.length, 0)}+ items
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-wider text-muted-foreground uppercase font-medium">From</dt>
              <dd className="font-serif text-2xl sm:text-3xl font-semibold text-chocolate">{contact.city}</dd>
            </div>
          </dl>
        </div>

        {/* Large Food Photograph - ONLY on desktop/laptop (Hidden on mobile) */}
        <div className="relative hidden lg:block animate-fade-in">
          <div className="absolute -inset-4 -z-10 rotate-2 rounded-[2.5rem] bg-primary/15 transition-transform duration-700 hover:rotate-1" />
          <div className="overflow-hidden rounded-[2rem] shadow-lift border border-border/60">
            <img
              src={img.hero}
              alt="A spread of Sri Rasthu homemade sweets, snacks and pickles"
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
      <section className="bg-secondary/70 py-10 sm:py-14 md:py-18 border-y border-border/50">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Shop by category</Eyebrow>
              <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-chocolate md:text-5xl">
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

          <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.id}
                to="/shop"
                hash={c.id === "bulk" ? "bulk-orders" : c.id}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-card border border-border/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <img
                  src={categoryImage[c.id]}
                  alt={c.name}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/90 via-chocolate/20 to-transparent transition-opacity group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                  <h3 className="font-serif text-lg sm:text-2xl font-semibold text-primary-foreground leading-tight">
                    {c.id === "bulk" ? "Bulk Orders" : c.id === "premium" ? "Premium Sweets" : c.name}
                  </h3>
                  <p className="mt-0.5 sm:mt-1 flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-medium text-primary-foreground/80">
                    {c.items.length} items{" "}
                    <ArrowRight className="size-2.5 sm:size-3 transition-transform group-hover:translate-x-1" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 py-10 sm:py-14 md:py-18">
        <Eyebrow>Bestsellers</Eyebrow>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-chocolate md:text-5xl">
          Loved in every home
        </h2>
        <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bestsellers.map((p) => (
            <ProductCard key={p.name} {...p} />
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* Instagram Reels Section with Inline HTML5 Video Playback */}
      <InstagramReelsSection />

      {/* Bulk Orders Banner */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 py-8 sm:py-12 md:py-14">
        <div className="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] bg-accent text-accent-foreground shadow-card">
          <img
            src={categoryImage.bulk}
            alt=""
            loading="lazy"
            className="absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover md:block"
          />
          <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-r from-accent to-transparent md:block" />
          <div className="relative max-w-xl p-6 sm:p-10 md:p-16">
            <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">Special bulk orders</p>
            <h2 className="mt-3 sm:mt-4 font-serif text-3xl sm:text-4xl leading-tight font-semibold md:text-5xl">
              Festivals, weddings & celebrations
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-accent-foreground/85 leading-relaxed">
              Bengali sweets, premium Bengali sweets and our Junnu varieties are prepared on bulk order. Tell us your occasion and required quantity.
            </p>
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hi Sri Rasthu, I'd like to enquire about a bulk order.")}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 sm:mt-8 inline-flex items-center gap-2 rounded-full bg-secondary px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold text-chocolate transition-transform duration-300 hover:-translate-y-0.5"
            >
              <MessageCircle className="size-4" /> Enquire for Bulk Orders
            </a>
          </div>
        </div>
      </section>

      {/* Customer Testimonials - Authentic review framework */}
      <section className="mx-auto max-w-7xl px-5 sm:px-6 py-10 sm:py-14 md:py-18">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="flex justify-center">
            <Eyebrow>Customer Stories</Eyebrow>
          </div>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-chocolate md:text-5xl">
            Loved by Families, Trusted Since 1998
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
            Every sweet, every snack and every homemade delicacy carries a little piece of our tradition. Here's what our customers say.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
          {sampleReviews.map((rev) => (
            <figure
              key={rev.name}
              className="relative flex flex-col justify-between rounded-3xl border border-border/70 bg-card p-6 sm:p-8 shadow-card transition-all duration-300 hover:shadow-lift hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  {/* 5-Star Visual Rating */}
                  <div className="flex items-center gap-1 text-gold">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="size-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded-full bg-secondary text-primary border border-primary/20">
                    {rev.tag}
                  </span>
                </div>

                <Quote className="size-7 text-primary/30 mb-2" />
                <blockquote className="font-serif text-base sm:text-lg text-chocolate/90 leading-relaxed italic">
                  "{rev.quote}"
                </blockquote>
              </div>

              <figcaption className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-chocolate">{rev.name}</p>
                  <p className="text-muted-foreground">{rev.location}</p>
                </div>
                <span className="text-[10px] text-muted-foreground/75 font-medium">Demo Feedback</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Real Customer Feedback Invitation */}
        <div className="mt-8 sm:mt-10 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground">
            Enjoyed our sweets and savouries?{" "}
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Namaste Sri Rasthu, I would like to share feedback about my order: ")}`}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-primary hover:text-chocolate underline inline-flex items-center gap-1"
            >
              Share your experience on WhatsApp <ArrowRight className="size-3" />
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
