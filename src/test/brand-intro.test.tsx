import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, expect, it, beforeEach, vi } from "vitest";
import { BrandIntro } from "@/components/site/BrandIntro";
import logo from "@/assets/srasthu_logo.png.asset.json";

const SESSION_KEY = "srasthu_intro_shown";

describe("BrandIntro Component", () => {
  beforeEach(() => {
    // Clear all session storage so each test starts fresh
    sessionStorage.clear();
    vi.clearAllTimers();
  });

  it("renders on first visit with logo, tagline, and heritage text", async () => {
    render(<BrandIntro />);

    // useEffect resolves shouldRender → true asynchronously
    expect(
      await screen.findByText(/Traditional Homemade Goodness Since 1998/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/The legacy of homemade goodness/i)
    ).toBeInTheDocument();

    const logoImg = screen.getByAltText("Sri Rasthu Swagruha Foods");
    expect(logoImg).toBeInTheDocument();
    expect(logoImg).toHaveAttribute("src", logo.url);
    expect(logoImg).toHaveAttribute("width", "681");
    expect(logoImg).toHaveAttribute("height", "274");
    expect(logoImg).toHaveAttribute("fetchpriority", "high");
    expect(logoImg).toHaveAttribute("decoding", "sync");
    expect(logoImg.className).toContain("aspect-[681/274]");

    // Logo wrapper must carry the CSS keyframe animation class
    const logoWrapper = logoImg.parentElement;
    expect(logoWrapper?.className).toContain("animate-intro-logo");

    // sessionStorage is marked so SPA in-tab navigation skips re-showing it
    expect(sessionStorage.getItem(SESSION_KEY)).toBe("1");
  });

  it("does not render if already shown in this tab session", async () => {
    sessionStorage.setItem(SESSION_KEY, "1");
    const { container } = render(<BrandIntro />);
    // After effects run, component should return null
    await act(async () => {});
    expect(container.firstChild).toBeNull();
  });

  it("allows user to skip the introduction", async () => {
    render(<BrandIntro />);

    const skipButton = await screen.findByRole("button", {
      name: /Skip introduction/i,
    });
    expect(skipButton).toBeInTheDocument();

    // Click skip — component starts exiting (500ms dismiss timeout)
    await act(async () => {
      fireEvent.click(skipButton);
      await new Promise((r) => setTimeout(r, 600));
    });

    expect(screen.queryByRole("status")).toBeNull();
  });

  it("clears session flag on beforeunload so animation replays on next page load", () => {
    sessionStorage.setItem(SESSION_KEY, "1");

    // Dispatch window beforeunload (fires on real page unload / reload)
    window.dispatchEvent(new Event("beforeunload"));

    // The beforeunload listener in BrandIntro.tsx should clear the key
    expect(sessionStorage.getItem(SESSION_KEY)).toBeNull();
  });
});
