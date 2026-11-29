import { useState, useEffect } from "react";
import { Phone, MapPin, ArrowUp } from "lucide-react";

export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/tYgLgRBgGWfHzkQP8?g_st=ic";
const PHONE_NUMBER = "+918179503423";
const WHATSAPP_URL = `https://wa.me/918179503423?text=${encodeURIComponent(
  "Namaste Sri Rasthu Swagruha Foods, I would like to enquire about placing an order."
)}`;

export function FloatingContactGroup() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <aside
      aria-label="Floating Contact Options"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-3 sm:gap-3.5 md:gap-4 pb-[env(safe-area-inset-bottom,0px)] pr-[env(safe-area-inset-right,0px)]"
    >
      {/* 0. Scroll to Top Button - Positioned directly above Location button with consistent 12-16px gap */}
      {showScrollTop && (
        <div className="flex items-center group animate-fade-in">
          <span
            id="tooltip-back-to-top"
            className="mr-2.5 hidden md:inline-block rounded-full bg-[#FDFBF7]/95 backdrop-blur-xs border border-[#E8D5B9] px-3.5 py-1 text-xs font-semibold text-[#642C19] shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
          >
            Back to Top
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            aria-describedby="tooltip-back-to-top"
            className="flex size-11 sm:size-12 md:size-13 items-center justify-center rounded-full bg-[#F7EBD5] text-[#642C19] border border-[#E8D5B9] shadow-[0_4px_16px_rgba(0,0,0,0.18)] hover:bg-[#EBD9BF] hover:scale-108 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            <ArrowUp className="size-5 sm:size-6 md:size-6.5 text-[#642C19] shrink-0" />
          </button>
        </div>
      )}

      {/* 1. Location Button - Warm Ivory background with Dark Chocolate Brown icon */}
      <div className="flex items-center group">
        <span
          id="tooltip-location"
          className="mr-2.5 hidden md:inline-block rounded-full bg-[#FDFBF7]/95 backdrop-blur-xs border border-[#E8D5B9] px-3.5 py-1 text-xs font-semibold text-[#642C19] shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
        >
          Find Our Location
        </span>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Find Sri Rasthu Swagruha Foods location on Google Maps"
          aria-describedby="tooltip-location"
          className="flex size-11 sm:size-12 md:size-13 items-center justify-center rounded-full bg-[#F7EBD5] text-[#642C19] border border-[#E8D5B9] shadow-[0_4px_16px_rgba(0,0,0,0.18)] hover:bg-[#EBD9BF] hover:scale-108 active:scale-95 transition-all duration-300"
        >
          <MapPin className="size-5 sm:size-6 md:size-6.5 text-[#642C19] shrink-0" />
        </a>
      </div>

      {/* 2. Call Button - Warm Ivory background with Dark Chocolate Brown icon */}
      <div className="flex items-center group">
        <span
          id="tooltip-call"
          className="mr-2.5 hidden md:inline-block rounded-full bg-[#FDFBF7]/95 backdrop-blur-xs border border-[#E8D5B9] px-3.5 py-1 text-xs font-semibold text-[#642C19] shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
        >
          Call Us
        </span>
        <a
          href={`tel:${PHONE_NUMBER}`}
          aria-label="Call Sri Rasthu Swagruha Foods at +91 8179503423"
          aria-describedby="tooltip-call"
          className="flex size-11 sm:size-12 md:size-13 items-center justify-center rounded-full bg-[#F7EBD5] text-[#642C19] border border-[#E8D5B9] shadow-[0_4px_16px_rgba(0,0,0,0.18)] hover:bg-[#EBD9BF] hover:scale-108 active:scale-95 transition-all duration-300"
        >
          <Phone className="size-5 sm:size-6 md:size-6.5 text-[#642C19] shrink-0" />
        </a>
      </div>

      {/* 3. WhatsApp Button - Official #25D366 Green background with Pure White icon */}
      <div className="flex items-center group">
        <span
          id="tooltip-whatsapp"
          className="mr-2.5 hidden md:inline-block rounded-full bg-[#FDFBF7]/95 backdrop-blur-xs border border-[#E8D5B9] px-3.5 py-1 text-xs font-semibold text-[#642C19] shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
        >
          Chat on WhatsApp
        </span>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Sri Rasthu Swagruha Foods on WhatsApp"
          aria-describedby="tooltip-whatsapp"
          className="flex size-11 sm:size-12 md:size-13 items-center justify-center rounded-full bg-[#25D366] text-[#FFFFFF] border border-[#E8D5B9] shadow-[0_4px_16px_rgba(0,0,0,0.18)] hover:brightness-105 hover:scale-108 active:scale-95 transition-all duration-300 animate-pulse-gentle"
        >
          {/* Authentic Official WhatsApp SVG Icon */}
          <svg
            viewBox="0 0 24 24"
            width="28"
            height="28"
            fill="currentColor"
            className="size-6 md:size-7 shrink-0 text-[#FFFFFF]"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.02 8.48 7.02 9.68C7.02 10.88 7.89 12.04 8.01 12.2C8.13 12.36 9.73 14.83 12.18 15.89C12.77 16.14 13.22 16.3 13.57 16.41C14.16 16.6 14.7 16.57 15.13 16.51C15.61 16.44 16.6 15.91 16.81 15.33C17.02 14.74 17.02 14.24 16.96 14.14C16.89 14.04 16.73 13.98 16.48 13.85C16.24 13.73 15.02 13.13 14.79 13.05C14.56 12.96 14.4 12.92 14.23 13.17C14.07 13.41 13.59 13.98 13.45 14.14C13.3 14.31 13.16 14.33 12.91 14.2C12.67 14.08 11.89 13.82 10.96 12.99C10.24 12.35 9.75 11.55 9.61 11.31C9.47 11.06 9.59 10.93 9.71 10.81C9.82 10.7 9.96 10.52 10.08 10.38C10.2 10.23 10.25 10.13 10.33 9.97C10.41 9.8 10.37 9.66 10.31 9.53C10.25 9.41 9.77 8.24 9.57 7.76C9.38 7.29 9.18 7.35 9.03 7.34C8.89 7.33 8.72 7.33 8.53 7.33Z" />
          </svg>
        </a>
      </div>
    </aside>
  );
}

// Backward compatibility alias
export { FloatingContactGroup as FloatingWhatsApp };
