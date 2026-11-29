/**
 * BrandIntro – Sri Rasthu opening logo animation.
 *
 * Glitch-free reload strategy:
 *
 * 1. `shouldRender` starts as `null` during SSR/hydration. A single
 *    `useEffect` resolves it on the first browser paint. This avoids the SSR
 *    mismatch that caused the logo to flash on hard-refresh.
 *
 * 2. The "shown this page-load" guard lives in `sessionStorage` with a key
 *    that is cleared on `beforeunload` (fires on every real reload/navigation)
 *    so the animation replays on every full page load.
 *
 *    SPA client-side navigations (Home → Shop → Home) do NOT fire
 *    `beforeunload`, so the tab key survives and the animation is not shown
 *    again mid-session — intentional.
 *
 * 3. `animation-fill-mode: both` (set in the CSS utilities) locks the element
 *    at opacity 0 before the keyframe begins, preventing any flash of the
 *    unstyled logo.
 *
 * 4. React StrictMode double-mounts are handled by `hasRunRef` which lets
 *    only the first effect invocation run the lifecycle.
 */

import { useEffect, useRef, useState } from "react";
import logo from "@/assets/srasthu_logo.png.asset.json";

const SESSION_KEY = "srasthu_intro_shown";

// Clear the session flag on every real page unload so the animation replays
// on the next page load / reload.
if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", () => {
    try { sessionStorage.removeItem(SESSION_KEY); } catch {}
  });
}

export function BrandIntro() {
  // null = unknown (SSR / first paint). true = show. false = hide.
  const [shouldRender, setShouldRender] = useState<boolean | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  // Prevents StrictMode double-effect from running the lifecycle twice.
  const hasRunRef = useRef(false);

  // ── Decide whether to show, after first browser paint ──────────────────
  useEffect(() => {
    if (hasRunRef.current) return;
    hasRunRef.current = true;

    // Respect reduced-motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShouldRender(false);
      return;
    }

    // Already shown in this tab session (SPA navigation guard)
    try {
      if (sessionStorage.getItem(SESSION_KEY)) {
        setShouldRender(false);
        return;
      }
      // Mark immediately so double-mounts in StrictMode don't re-enter
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // sessionStorage blocked → still show it
    }

    setShouldRender(true);
  }, []);

  // ── Schedule the exit once the animation is visible ────────────────────
  useEffect(() => {
    if (!shouldRender) return;

    // Timeline:
    //  0 ms   – CSS keyframe animations play (handled by browser)
    // 2350 ms – begin opacity-out transition (700 ms)
    // 3050 ms – remove from DOM
    const tExit = setTimeout(() => setIsExiting(true), 2350);
    const tUnmount = setTimeout(() => setShouldRender(false), 3050);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " ") dismiss();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(tExit);
      clearTimeout(tUnmount);
      window.removeEventListener("keydown", handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldRender]);

  const dismiss = () => {
    setIsExiting(true);
    setTimeout(() => setShouldRender(false), 500);
  };

  // null = SSR/hydration paint — render nothing to avoid flash
  if (shouldRender !== true) return null;

  return (
    <aside
      role="status"
      aria-label="Welcome to Sri Rasthu Swagruha Foods"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#FDFBF7] via-[#FAF6F0] to-[#F5EFEB] px-6 select-none transition-opacity duration-700 ease-in-out ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      onClick={dismiss}
    >
      {/* Traditional double-border corner motif */}
      <div className="pointer-events-none absolute inset-4 md:inset-8 border border-gold/25 rounded-2xl" />
      <div className="pointer-events-none absolute inset-5 md:inset-9 border border-primary/10 rounded-xl" />

      {/* Branded content card */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-lg mx-auto">

        {/* Heritage subtitle – slides down from above */}
        <div className="animate-intro-sub">
          <span className="inline-block text-[11px] md:text-xs font-semibold tracking-[0.28em] uppercase text-primary/80 mb-4 md:mb-6">
            Traditional Homemade Goodness Since 1998
          </span>
        </div>

        {/* Logo – scales up and fades in; fill-mode:both keeps it at opacity-0 until the keyframe fires */}
        <div className="animate-intro-logo">
          <img
            src={logo.url}
            alt="Sri Rasthu Swagruha Foods"
            width={681}
            height={274}
            fetchPriority="high"
            decoding="sync"
            className="h-24 md:h-32 w-auto aspect-[681/274] object-contain drop-shadow-sm mb-4 md:mb-5 select-none"
          />
        </div>

        {/* Gold decorative divider */}
        <div className="animate-intro-divider flex items-center justify-center gap-3 my-2 text-gold">
          <span className="h-px w-10 md:w-16 bg-gradient-to-r from-transparent via-gold to-gold" />
          <span className="text-xs text-gold">✦</span>
          <span className="h-px w-10 md:w-16 bg-gradient-to-l from-transparent via-gold to-gold" />
        </div>

        {/* Tagline – fades up from below */}
        <div className="animate-intro-tagline">
          <p className="font-serif italic text-xl md:text-2xl text-chocolate font-medium tracking-wide mt-2">
            "The legacy of homemade goodness"
          </p>
        </div>

        {/* Skip indicator */}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); dismiss(); }}
          className="mt-8 md:mt-10 text-[11px] uppercase tracking-widest text-muted-foreground/60 hover:text-primary transition-colors cursor-pointer"
          aria-label="Skip introduction"
        >
          Skip
        </button>
      </div>
    </aside>
  );
}
