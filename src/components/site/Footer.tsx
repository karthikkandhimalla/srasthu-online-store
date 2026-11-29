import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone, MapPin } from "lucide-react";
import logo from "@/assets/srasthu_logo.png.asset.json";
import { categories, contact } from "@/lib/menu";

export function Footer() {
  return (
    <footer className="mt-24 bg-chocolate text-primary-foreground">
      <div className="h-2 motif-border opacity-60" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block rounded-2xl bg-secondary p-4">
            <img
              src={logo.url}
              alt="Srasthu Swagruha Foods"
              width={681}
              height={274}
              loading="lazy"
              decoding="async"
              className="h-14 w-auto aspect-[681/274] object-contain select-none"
            />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-primary-foreground/75">
            Authentic Telugu swagruha foods — ghee sweets, karam podulu, pickles and snacks, made the homemade way in {contact.city} since 1998.
          </p>
        </div>
        <div>
          <h4 className="text-xl">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/75">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/shop" className="hover:text-gold">Shop All</Link></li>
            <li><Link to="/" hash="story" className="hover:text-gold">Our Story</Link></li>
            <li><Link to="/shop" hash="bulk-orders" className="hover:text-gold">Bulk Orders</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xl">Categories</h4>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/75">
            {categories.map((c) => (
              <li key={c.id}><Link to="/shop" hash={c.id} className="hover:text-gold">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-xl">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
            {contact.phones.map((p) => (
              <li key={p} className="flex items-center gap-2"><Phone className="size-4" /><a href={`tel:+91${p}`}>{p}</a></li>
            ))}
            <li className="flex items-center gap-2"><MapPin className="size-4" />{contact.city}, Telangana</li>
          </ul>
          <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:-translate-y-0.5">
            <MessageCircle className="size-4" /> Order on WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-6 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} Srasthu – Swagruha Foods. All rights reserved.
      </div>
    </footer>
  );
}
