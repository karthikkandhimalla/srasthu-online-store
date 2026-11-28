import { Link } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/srasthu_logo.png.asset.json";
import { useCart } from "@/lib/cart";

const nav = [
  { label: "Shop All", hash: undefined },
  { label: "Sweets", hash: "sweets" },
  { label: "Home Food", hash: "home-food" },
  { label: "Namkeen", hash: "namkeen" },
  { label: "Pickles", hash: "pickles" },
  { label: "Podi", hash: "podi" },
  { label: "Bulk Orders", hash: "bulk-orders" },
] as const;

export function Header() {
  const { count, wish } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40">
      <div className="bg-chocolate py-2 text-center text-xs tracking-[0.2em] text-primary-foreground uppercase">
        Traditional Homemade Goodness Since 1998
      </div>
      <div className="border-b border-border bg-secondary/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-3">
          <Link to="/" className="shrink-0" aria-label="Srasthu home">
            <img src={logo.url} alt="Srasthu Swagruha Foods" className="h-12 w-auto md:h-14" />
          </Link>
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            <Link to="/" className="rounded-full px-3 py-2 text-sm font-medium hover:bg-muted" activeOptions={{ exact: true }} activeProps={{ className: "text-primary" }}>Home</Link>
            {nav.map((n) => (
              <Link key={n.label} to="/shop" {...(n.hash ? { hash: n.hash } : {})} className="rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-muted hover:text-primary">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <IconBtn label="Search"><Search className="size-5" /></IconBtn>
            <IconBtn label="Account" className="hidden sm:inline-flex"><User className="size-5" /></IconBtn>
            <IconBtn label="Wishlist" badge={wish.size}><Heart className="size-5" /></IconBtn>
            <IconBtn label="Cart" badge={count}><ShoppingBag className="size-5" /></IconBtn>
            <button className="inline-flex size-10 items-center justify-center rounded-full hover:bg-muted lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="grid gap-1 border-t border-border px-6 py-3 lg:hidden">
            <Link to="/" onClick={() => setOpen(false)} className="py-2 font-medium">Home</Link>
            {nav.map((n) => (
              <Link key={n.label} to="/shop" {...(n.hash ? { hash: n.hash } : {})} onClick={() => setOpen(false)} className="py-2 font-medium">{n.label}</Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

function IconBtn({ label, children, badge, className = "" }: { label: string; children: React.ReactNode; badge?: number; className?: string }) {
  return (
    <button aria-label={label} className={`relative inline-flex size-10 items-center justify-center rounded-full border border-transparent transition-colors hover:border-border hover:bg-card ${className}`}>
      {children}
      {badge ? (
        <span className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{badge}</span>
      ) : null}
    </button>
  );
}
