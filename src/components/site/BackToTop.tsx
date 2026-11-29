import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 350);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="fixed bottom-[185px] right-5 md:right-5.5 z-40 flex size-10 items-center justify-center rounded-full border border-border bg-secondary/95 backdrop-blur-xs text-chocolate shadow-card hover:bg-card hover:border-primary hover:text-primary transition-all duration-300 animate-fade-in"
    >
      <ArrowUp className="size-4" />
    </button>
  );
}
