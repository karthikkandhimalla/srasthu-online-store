import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { InstagramReelsSection } from "@/components/site/InstagramReelsSection";
import { instagramReels, INSTAGRAM_PROFILE_URL } from "@/lib/reels";

describe("InstagramReelsSection Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Mock HTMLMediaElement methods in jsdom
    window.HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined);
    window.HTMLMediaElement.prototype.pause = vi.fn();
    window.HTMLMediaElement.prototype.load = vi.fn();
  });

  it("renders the 3 vertical Reel cards with real thumbnails and heading", () => {
    render(<InstagramReelsSection />);

    // Section heading and subtitle
    expect(screen.getByText(/A Taste of Sri Rasthu, Through Our Lens/i)).toBeInTheDocument();
    expect(screen.getByText(/discover the flavours, preparation and homemade goodness/i)).toBeInTheDocument();

    // Verify exactly 3 reel cards are rendered
    expect(instagramReels).toHaveLength(3);
    instagramReels.forEach((reel) => {
      const playButton = screen.getByRole("button", { name: new RegExp(`Play ${reel.title} inline`, "i") });
      expect(playButton).toBeInTheDocument();

      const img = screen.getByAltText(reel.title);
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("src", reel.thumbnail);
    });

    // Verify Follow button links to official Instagram profile
    const followBtn = screen.getByRole("link", { name: /Follow Us on Instagram/i });
    expect(followBtn).toHaveAttribute("href", INSTAGRAM_PROFILE_URL);
    expect(followBtn).toHaveAttribute("target", "_blank");
  });

  it("starts inline HTML5 video playback when clicking Play without navigating away", () => {
    render(<InstagramReelsSection />);

    const firstReel = instagramReels[0]!;
    const playButton = screen.getByRole("button", { name: new RegExp(`Play ${firstReel.title} inline`, "i") });

    // Click play button
    fireEvent.click(playButton);

    // Should mount an HTML5 <video> element with controls and playsInline
    const video = document.querySelector("video");
    expect(video).toBeInTheDocument();
    expect(video).toHaveAttribute("src", firstReel.videoSrc);
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("playsinline");
    expect(video).not.toHaveAttribute("muted");
    expect(video?.muted).toBe(false);
    expect(video?.volume).toBe(1.0);
    expect(video?.className).toContain("object-cover");
  });

  it("enables unmuted audio by default with volume at 1.0 when played", () => {
    render(<InstagramReelsSection />);

    const firstReel = instagramReels[0]!;
    const playButton = screen.getByRole("button", { name: new RegExp(`Play ${firstReel.title} inline`, "i") });
    fireEvent.click(playButton);

    const video = document.querySelector("video");
    expect(video).toBeInTheDocument();
    expect(video?.muted).toBe(false);
    expect(video?.volume).toBe(1.0);
    expect(video).not.toHaveAttribute("muted");
  });

  it("pauses active video when another video is played", () => {
    render(<InstagramReelsSection />);

    const reel1 = instagramReels[0]!;
    const reel2 = instagramReels[1]!;

    const playBtn1 = screen.getByRole("button", { name: new RegExp(`Play ${reel1.title} inline`, "i") });
    fireEvent.click(playBtn1);

    const video1 = document.querySelector("video");
    expect(video1).toBeInTheDocument();

    // Now start Reel 2
    const playBtn2 = screen.getByRole("button", { name: new RegExp(`Play ${reel2.title} inline`, "i") });
    fireEvent.click(playBtn2);

    const videos = document.querySelectorAll("video");
    expect(videos.length).toBeGreaterThanOrEqual(1);

    // Verify pause was called on other active videos
    expect(window.HTMLMediaElement.prototype.pause).toHaveBeenCalled();
  });

  it("gracefully displays video source requirement when MP4 source errors without redirecting", () => {
    render(<InstagramReelsSection />);

    const firstReel = instagramReels[0]!;
    const playButton = screen.getByRole("button", { name: new RegExp(`Play ${firstReel.title} inline`, "i") });
    fireEvent.click(playButton);

    const video = document.querySelector("video");
    expect(video).toBeInTheDocument();

    // Simulate error event (e.g. MP4 file not yet dropped into public/reels/)
    act(() => {
      fireEvent.error(video!);
    });

    // Should show graceful prompt without redirecting
    expect(screen.getByText(/Video Source Required/i)).toBeInTheDocument();
    expect(screen.getByText(firstReel.videoSrc)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Retry Playback/i })).toBeInTheDocument();
  });
});
