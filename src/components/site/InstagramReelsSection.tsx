import { useState, useRef, useEffect } from "react";
import { Play, ArrowRight, Instagram, Film, AlertCircle, RefreshCw, Loader2 } from "lucide-react";
import { instagramReels, INSTAGRAM_PROFILE_URL, type ReelItem } from "@/lib/reels";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-2">
      <span className="size-1.5 rotate-45 bg-accent" />
      <p className="text-xs font-semibold tracking-[0.28em] text-accent uppercase">{children}</p>
    </div>
  );
}

export function InstagramReelsSection() {
  // Tracks which reels have been activated for inline video playback
  const [activeReelIds, setActiveReelIds] = useState<Record<string, boolean>>({});
  // Tracks loading state per reel
  const [loadingReelIds, setLoadingReelIds] = useState<Record<string, boolean>>({});
  // Tracks video loading errors (e.g. MP4 not yet placed in public/reels/)
  const [errorReelIds, setErrorReelIds] = useState<Record<string, boolean>>({});

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Stop and clean up all video playback when the component unmounts
  useEffect(() => {
    return () => {
      Object.values(videoRefs.current).forEach((videoEl) => {
        if (videoEl) {
          try {
            videoEl.pause();
            videoEl.removeAttribute("src");
            videoEl.load();
          } catch {}
        }
      });
    };
  }, []);

  // When a reel becomes active, ensure volume is 1.0 and unmuted
  useEffect(() => {
    Object.entries(activeReelIds).forEach(([id, isActive]) => {
      if (isActive) {
        const videoEl = videoRefs.current[id];
        if (videoEl) {
          videoEl.muted = false;
          videoEl.volume = 1.0;
          videoEl.play().catch((err) => {
            // If browser blocks unmuted playback policy on first gesture, play muted as fallback
            if (err?.name === "NotAllowedError" && videoEl) {
              videoEl.muted = true;
              videoEl.play().catch(() => {});
            }
          });
        }
      }
    });
  }, [activeReelIds]);

  const handleStartPlay = (reel: ReelItem) => {
    // Activate inline playback for this card
    setActiveReelIds((prev) => ({ ...prev, [reel.id]: true }));
    setLoadingReelIds((prev) => ({ ...prev, [reel.id]: true }));
    setErrorReelIds((prev) => ({ ...prev, [reel.id]: false }));

    // Pause any other video that is currently active or playing
    Object.entries(videoRefs.current).forEach(([otherId, videoEl]) => {
      if (otherId !== reel.id && videoEl) {
        try {
          videoEl.pause();
        } catch {}
      }
    });

    const videoEl = videoRefs.current[reel.id];
    if (videoEl) {
      videoEl.muted = false;
      videoEl.volume = 1.0;
      videoEl.play().catch((err) => {
        if (err?.name === "NotAllowedError" && videoEl) {
          videoEl.muted = true;
          videoEl.play().catch(() => {});
        }
      });
    }
  };

  const handleVideoPlaying = (id: string) => {
    setLoadingReelIds((prev) => ({ ...prev, [id]: false }));
    // Ensure all other videos are paused when this video begins playing
    Object.entries(videoRefs.current).forEach(([otherId, videoEl]) => {
      if (otherId !== id && videoEl) {
        try {
          videoEl.pause();
        } catch {}
      }
    });
  };

  const handleVideoWaiting = (id: string) => {
    setLoadingReelIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleVideoError = (id: string) => {
    const videoEl = videoRefs.current[id];
    // Ignore aborted loads (code 1: MEDIA_ERR_ABORTED) from switching videos
    if (videoEl?.error && videoEl.error.code === 1) {
      return;
    }
    setLoadingReelIds((prev) => ({ ...prev, [id]: false }));
    setErrorReelIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleRetry = (reel: ReelItem) => {
    setErrorReelIds((prev) => ({ ...prev, [reel.id]: false }));
    setLoadingReelIds((prev) => ({ ...prev, [reel.id]: true }));
    const videoEl = videoRefs.current[reel.id];
    if (videoEl) {
      videoEl.load();
      videoEl.play().catch(() => {});
    }
  };

  return (
    <section id="story" className="mx-auto max-w-7xl scroll-mt-32 px-5 sm:px-6 py-10 sm:py-14 md:py-18">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
        <div className="flex justify-center">
          <Eyebrow>Through Our Lens</Eyebrow>
        </div>
        <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-chocolate md:text-5xl">
          A Taste of Sri Rasthu, Through Our Lens
        </h2>
        <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
          From our traditional kitchen to your home, discover the flavours, preparation and homemade goodness behind every Sri Rasthu favourite.
        </p>
      </div>

      {/* 3 Standalone Vertical 9:16 Reel Cards with Real Inline Video Playback */}
      <div className="flex gap-5 overflow-x-auto pb-4 pt-2 px-4 -mx-4 snap-x snap-mandatory scrollbar-none sm:mx-auto sm:px-0 sm:grid sm:grid-cols-3 sm:gap-6 lg:gap-8 max-w-5xl">
        {instagramReels.map((reel) => {
          const isActive = !!activeReelIds[reel.id];
          const isLoading = !!loadingReelIds[reel.id];
          const hasError = !!errorReelIds[reel.id];

          return (
            <div
              key={reel.id}
              className="group relative flex-none w-[72vw] sm:w-auto snap-center aspect-[9/16] rounded-3xl overflow-hidden shadow-card border border-border/60 transition-all duration-300 hover:shadow-lift hover:-translate-y-1.5 select-none bg-chocolate"
            >
              {!isActive ? (
                /* Unplayed State: Authentic Thumbnail with Centered Play Button (No Redirection to Instagram) */
                <button
                  type="button"
                  onClick={() => handleStartPlay(reel)}
                  aria-label={`Play ${reel.title} inline`}
                  className="relative w-full h-full block text-left cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-primary rounded-3xl overflow-hidden"
                >
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle dark vignette overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/25 transition-opacity duration-300 group-hover:opacity-85" />

                  {/* Centred subtle play icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex size-14 md:size-16 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md border border-white/40 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:border-primary">
                      <Play className="size-6 md:size-7 fill-white text-white ml-0.5" />
                    </div>
                  </div>

                  {/* Subtle Instagram badge indicator in corner */}
                  <div className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
                    <Instagram className="size-4" />
                  </div>
                </button>
              ) : hasError ? (
                /* Graceful Fallback if MP4 is not yet provided or failed to load */
                <div className="relative w-full h-full">
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/80 backdrop-blur-xs text-white">
                    <div className="size-12 rounded-full bg-primary/20 text-primary flex items-center justify-center mb-3">
                      <Film className="size-6" />
                    </div>
                    <p className="font-serif text-lg font-semibold text-primary-foreground mb-1">
                      Video Source Required
                    </p>
                    <p className="text-xs text-primary-foreground/75 mb-4 max-w-xs leading-relaxed">
                      Place the original MP4 file in:
                      <br />
                      <code className="inline-block mt-1 bg-black/60 px-2 py-0.5 rounded text-gold font-mono text-[11px]">
                        {reel.videoSrc}
                      </code>
                    </p>
                    <div className="flex flex-col gap-2 w-full max-w-xs">
                      <button
                        type="button"
                        onClick={() => handleRetry(reel)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-secondary text-chocolate px-4 py-2 text-xs font-semibold shadow-xs hover:bg-card transition-colors cursor-pointer"
                      >
                        <RefreshCw className="size-3.5" />
                        Retry Playback
                      </button>
                      <a
                        href={reel.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
                      >
                        <Instagram className="size-3.5" />
                        Watch on Instagram
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                /* Active HTML5 Inline Video Player */
                <div className="relative w-full h-full bg-black">
                  <video
                    ref={(el) => {
                      videoRefs.current[reel.id] = el;
                      if (el) {
                        el.muted = false;
                        el.volume = 1.0;
                      }
                    }}
                    src={reel.videoSrc}
                    poster={reel.thumbnail}
                    controls
                    autoPlay
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover rounded-3xl"
                    onPlay={() => handleVideoPlaying(reel.id)}
                    onPlaying={() => handleVideoPlaying(reel.id)}
                    onWaiting={() => handleVideoWaiting(reel.id)}
                    onError={() => handleVideoError(reel.id)}
                  >
                    Your browser does not support HTML5 video playback.
                  </video>

                  {/* Loading spinner while buffering */}
                  {isLoading && (
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-xs">
                      <Loader2 className="size-8 text-white animate-spin" />
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Follow Us on Instagram Button (The ONLY link to Instagram) */}
      <div className="mt-12 flex justify-center">
        <a
          href={INSTAGRAM_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-chocolate hover:shadow-lift"
        >
          <Instagram className="size-5" />
          Follow Us on Instagram <ArrowRight className="size-4" />
        </a>
      </div>
    </section>
  );
}
