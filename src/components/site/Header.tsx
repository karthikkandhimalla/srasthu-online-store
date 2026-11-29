import { Link, useRouter, useLocation } from "@tanstack/react-router";
import { Heart, Search, ShoppingBag, Menu, X, PhoneCall } from "lucide-react";
import { useState, useEffect } from "react";
import logo from "@/assets/srasthu_logo.png.asset.json";
import { useCart } from "@/lib/cart";
import { contact } from "@/lib/menu";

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
  const { count, wish, openCart, openWishlist, openSearch } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setOpen(false);

    if (location.pathname === "/") {
      // Already on homepage: smoothly scroll to top
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    } else {
      // On another page: navigate to "/" and ensure scroll to top
      router.navigate({ to: "/" }).then(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        });
      });
    }
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Top Heritage Notice Bar */}
      <div className="bg-chocolate py-1.5 text-center text-[11px] md:text-xs tracking-[0.22em] text-primary-foreground uppercase font-medium flex items-center justify-center gap-3 px-4">
        <span>Traditional Homemade Goodness Since 1998</span>
        <span className="hidden sm:inline text-gold">•</span>
        <a
          href={`tel:+91${contact.phones[0]}`}
          className="hidden sm:inline-flex items-center gap-1 text-gold hover:underline"
        >
          <PhoneCall className="size-3" /> {contact.phones[0]}
        </a>
      </div>

      {/* Main Navbar */}
      <div
        className={`border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-200 py-2.5 md:py-3 ${
          scrolled
            ? "border-border/80 bg-secondary/95 backdrop-blur-md shadow-xs"
            : "border-border bg-secondary/90 backdrop-blur-xs"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 sm:gap-6 px-4 sm:px-6">
          {/* Logo with explicit smooth scroll to top and locked aspect ratio */}
          <a
            href="/"
            onClick={handleLogoClick}
            className="shrink-0 cursor-pointer transition-transform duration-200 hover:scale-102 active:scale-98 relative z-20 block select-none origin-left"
            aria-label="Sri Rasthu home - Return to top"
          >
            <img
              src={logo.url}
              alt="Sri Rasthu Swagruha Foods"
              width={681}
              height={274}
              fetchPriority="high"
              decoding="async"
              className="h-9 sm:h-11 md:h-14 w-auto aspect-[681/274] object-contain pointer-events-auto shrink-0 select-none"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Main Navigation">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="relative px-3.5 py-2 text-sm font-semibold transition-colors hover:text-primary group"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-primary font-bold" }}
            >
              Home
              <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-primary scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100" />
            </Link>
            {nav.map((n) => (
              <Link
                key={n.label}
                to="/shop"
                {...(n.hash ? { hash: n.hash } : {})}
                className="relative px-3.5 py-2 text-sm font-semibold text-chocolate/90 transition-colors hover:text-primary group"
                activeProps={{ className: "text-primary font-bold" }}
              >
                {n.label}
                <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-primary scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="ml-auto flex items-center gap-1 sm:gap-1.5 lg:ml-0">
            <IconBtn label="Search menu" onClick={openSearch}>
              <Search className="size-4.5 sm:size-5" />
            </IconBtn>

            <IconBtn label="View Favorites" badge={wish.size} onClick={openWishlist}>
              <Heart className={`size-4.5 sm:size-5 ${wish.size > 0 ? "fill-primary text-primary" : ""}`} />
            </IconBtn>

            <IconBtn label="View Cart" badge={count} onClick={openCart}>
              <ShoppingBag className="size-4.5 sm:size-5" />
            </IconBtn>

            <button
              className="inline-flex size-9 sm:size-10 items-center justify-center rounded-full hover:bg-muted text-chocolate lg:hidden cursor-pointer"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X className="size-5 sm:size-6" /> : <Menu className="size-5 sm:size-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {open && (
          <nav className="grid gap-1 border-t border-border px-5 py-4 lg:hidden bg-card/98 backdrop-blur-md animate-fade-in shadow-card">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="py-3 px-3 rounded-xl font-semibold text-chocolate hover:text-primary hover:bg-secondary/70 transition-colors flex items-center justify-between text-base"
            >
              <span>Home</span>
            </Link>
            {nav.map((n) => (
              <Link
                key={n.label}
                to="/shop"
                {...(n.hash ? { hash: n.hash } : {})}
                onClick={() => setOpen(false)}
                className="py-3 px-3 rounded-xl font-semibold text-chocolate hover:text-primary hover:bg-secondary/70 transition-colors flex items-center justify-between text-base border-t border-border/40"
              >
                <span>{n.label}</span>
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-border flex items-center justify-between px-3 text-xs text-muted-foreground">
              <span>Ordering Hotline:</span>
              <a href={`tel:+91${contact.phones[0]}`} className="font-semibold text-primary hover:underline">
                {contact.phones[0]}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

function IconBtn({
  label,
  children,
  badge,
  onClick,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  badge?: number;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`relative inline-flex size-9 sm:size-10 items-center justify-center rounded-full border border-transparent transition-all duration-200 hover:border-border hover:bg-card hover:scale-105 active:scale-95 cursor-pointer text-chocolate ${className}`}
    >
      {children}
      {badge && badge > 0 ? (
        <span className="absolute -top-0.5 -right-0.5 flex size-4.5 sm:size-5 items-center justify-center rounded-full bg-primary text-[9px] sm:text-[10px] font-bold text-primary-foreground shadow-xs animate-scale-in">
          {badge}
        </span>
      ) : null}
    </button>
  );
}
