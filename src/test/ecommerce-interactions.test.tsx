import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { CartProvider, useCart } from "@/lib/cart";
import { CartDrawer } from "@/components/site/CartDrawer";
import { SearchOverlay } from "@/components/site/SearchOverlay";
import { CheckoutModal } from "@/components/site/CheckoutModal";
import { Header } from "@/components/site/Header";
import { FloatingContactGroup } from "@/components/site/FloatingContactGroup";

const mockNavigate = vi.fn().mockResolvedValue(true);
let currentPathname = "/";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, activeOptions, activeProps, ...props }: any) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
  useRouter: () => ({
    navigate: mockNavigate,
  }),
  useLocation: () => ({
    pathname: currentPathname,
  }),
}));

function TestHarness() {
  const { openCart, openSearch, addItem } = useCart();
  return (
    <div>
      <button onClick={() => addItem({ name: "Kajukathli", category: "Sweets", image: "/test.jpg", weight: "500g" })}>
        Add Sweet
      </button>
      <button onClick={openCart}>Open Cart</button>
      <button onClick={openSearch}>Open Search</button>
      <CartDrawer />
      <SearchOverlay />
      <CheckoutModal />
    </div>
  );
}

describe("E-commerce and Navbar functionality", () => {
  beforeEach(() => {
    localStorage.clear();
    mockNavigate.mockClear();
    currentPathname = "/";
  });

  it("opens cart drawer, displays added items, and allows proceeding to checkout", () => {
    render(
      <CartProvider>
        <TestHarness />
      </CartProvider>
    );

    // Add item
    fireEvent.click(screen.getByText("Add Sweet"));

    // Open Cart
    fireEvent.click(screen.getByText("Open Cart"));

    expect(screen.getByRole("dialog", { name: /Shopping Cart/i })).toBeInTheDocument();
    expect(screen.getByText("Kajukathli")).toBeInTheDocument();
    expect(screen.getByText("Weight: 500g")).toBeInTheDocument();
    
    // Proceed to Checkout button
    const checkoutBtn = screen.getByRole("button", { name: /Proceed to Checkout/i });
    expect(checkoutBtn).toBeInTheDocument();
    fireEvent.click(checkoutBtn);

    // Verify Checkout Modal opens
    expect(screen.getByRole("dialog", { name: /Checkout and Delivery Details/i })).toBeInTheDocument();
  });

  it("reprices cart packs and combines matching weights before checkout", () => {
    const product = { name: "Kalakand", category: "Sweets", image: "/test.jpg" };
    localStorage.setItem("srasthu_cart_items", JSON.stringify([
      { ...product, weight: "1kg", quantity: 2 },
      { ...product, weight: "500g", quantity: 1 },
    ]));
    render(<CartProvider><TestHarness /></CartProvider>);
    fireEvent.click(screen.getByText("Open Cart"));
    fireEvent.change(screen.getByDisplayValue("1 kg"), { target: { value: "500g" } });
    expect(screen.getByText("\u20b9260/500g")).toBeInTheDocument();
    const selector = screen.getByRole("combobox", { name: "Weight for Kalakand" });
    fireEvent.change(selector, { target: { value: "1kg" } });
    expect(screen.getByText("\u20b9520/kg")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Proceed to Checkout/i }));
    expect(screen.getAllByText("\u20b91,560")).toHaveLength(2);
    fireEvent.change(screen.getByDisplayValue("1 kg"), { target: { value: "250g" } });
    expect(screen.getAllByText("\u20b9390")).toHaveLength(2);
  });

  it("opens search overlay and filters menu items", () => {
    render(
      <CartProvider>
        <TestHarness />
      </CartProvider>
    );

    // Open Search
    fireEvent.click(screen.getByText("Open Search"));

    expect(screen.getByRole("dialog", { name: /Search Menu/i })).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/Search ariselu/i);
    fireEvent.change(input, { target: { value: "Ariselu" } });

    expect(screen.getByText("Ariselu")).toBeInTheDocument();
  });

  it("validates checkout required fields before submitting to WhatsApp", () => {
    const windowOpenSpy = vi.spyOn(window, "open").mockImplementation(() => null);

    render(
      <CartProvider>
        <TestHarness />
      </CartProvider>
    );

    fireEvent.click(screen.getByText("Add Sweet"));
    fireEvent.click(screen.getByText("Open Cart"));
    fireEvent.click(screen.getByRole("button", { name: /Proceed to Checkout/i }));

    const submitBtn = screen.getByRole("button", { name: /Proceed to Send Order via WhatsApp/i });
    fireEvent.click(submitBtn);

    // Should not open WhatsApp yet because form fields are empty
    expect(windowOpenSpy).not.toHaveBeenCalled();

    // Fill valid data
    fireEvent.change(screen.getByPlaceholderText(/e.g. Ramesh Reddy/i), { target: { value: "Karthik" } });
    fireEvent.change(screen.getByPlaceholderText(/e.g. 9876543210/i), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByPlaceholderText(/Door \/ Flat No/i), { target: { value: "House No 12, Main Street" } });
    fireEvent.change(screen.getByPlaceholderText(/e.g. 506001/i), { target: { value: "506001" } });

    fireEvent.click(submitBtn);

    // Now WhatsApp should be opened with customer & order details
    expect(windowOpenSpy).toHaveBeenCalledTimes(1);
    const callArg = windowOpenSpy.mock.calls[0]?.[0] as string;
    expect(callArg).toContain("https://wa.me/918179503423?text=");
    expect(decodeURIComponent(callArg)).toContain("Karthik");
    expect(decodeURIComponent(callArg)).toContain("Kajukathli [500g] × 1");

    windowOpenSpy.mockRestore();
  });

  it("Header has no account icon and has functioning Logo scroll-to-top", () => {
    const scrollToSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    const { unmount } = render(
      <CartProvider>
        <Header />
      </CartProvider>
    );

    // Account icon should be absent
    expect(screen.queryByLabelText(/account/i)).toBeNull();

    // Verify logo image has explicit dimensions and aspect ratio to prevent reload layout shifts
    const logoImg = screen.getByAltText("Sri Rasthu Swagruha Foods");
    expect(logoImg).toHaveAttribute("width", "681");
    expect(logoImg).toHaveAttribute("height", "274");
    expect(logoImg).toHaveAttribute("fetchpriority", "high");
    expect(logoImg.className).toContain("aspect-[681/274]");

    // Click Logo when on homepage "/"
    const logoLink = screen.getByLabelText(/Sri Rasthu home - Return to top/i);
    expect(logoLink).toBeInTheDocument();
    fireEvent.click(logoLink);

    // Must smoothly scroll to top
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "smooth" });

    unmount();

    // Now test clicking Logo when on "/shop"
    currentPathname = "/shop";
    render(
      <CartProvider>
        <Header />
      </CartProvider>
    );

    const shopLogoLink = screen.getByLabelText(/Sri Rasthu home - Return to top/i);
    fireEvent.click(shopLogoLink);
    expect(mockNavigate).toHaveBeenCalledWith({ to: "/" });

    scrollToSpy.mockRestore();
  });

  it("persists cart items in localStorage across renders", () => {
    const { unmount } = render(
      <CartProvider>
        <TestHarness />
      </CartProvider>
    );

    fireEvent.click(screen.getByText("Add Sweet"));

    const stored = localStorage.getItem("srasthu_cart_items");
    expect(stored).toBeTruthy();
    expect(stored).toContain("Kajukathli");

    unmount();

    // Re-mount new instance to simulate new page load
    render(
      <CartProvider>
        <TestHarness />
      </CartProvider>
    );

    fireEvent.click(screen.getByText("Open Cart"));
    expect(screen.getByText("Kajukathli")).toBeInTheDocument();
  });

  it("renders floating contact group with WhatsApp, Call, and Google Maps location links", () => {
    render(<FloatingContactGroup />);

    // 1. WhatsApp link with authentic green button & official WhatsApp target
    const whatsappLink = screen.getByLabelText(/Chat with Sri Rasthu Swagruha Foods on WhatsApp/i);
    expect(whatsappLink).toBeInTheDocument();
    expect(whatsappLink).toHaveAttribute("href", expect.stringContaining("https://wa.me/918179503423"));
    expect(whatsappLink).toHaveAttribute("target", "_blank");

    // 2. Call link with phone dialler protocol
    const callLink = screen.getByLabelText(/Call Sri Rasthu Swagruha Foods at \+91 8179503423/i);
    expect(callLink).toBeInTheDocument();
    expect(callLink).toHaveAttribute("href", "tel:+918179503423");

    // 3. Location link opening exact Google Maps link
    const locationLink = screen.getByLabelText(/Find Sri Rasthu Swagruha Foods location on Google Maps/i);
    expect(locationLink).toBeInTheDocument();
    expect(locationLink).toHaveAttribute("href", "https://maps.app.goo.gl/tYgLgRBgGWfHzkQP8?g_st=ic");
    expect(locationLink).toHaveAttribute("target", "_blank");

    // Tooltips
    expect(screen.getByText("Chat on WhatsApp")).toBeInTheDocument();
    expect(screen.getByText("Call Us")).toBeInTheDocument();
    expect(screen.getByText("Find Our Location")).toBeInTheDocument();
  });

  it("reveals and activates scroll-to-top button when user scrolls down", () => {
    const scrollToSpy = vi.spyOn(window, "scrollTo").mockImplementation(() => {});

    render(<FloatingContactGroup />);

    // Initially at top: Back to top should not be rendered
    expect(screen.queryByLabelText(/Scroll back to top/i)).toBeNull();

    // Simulate scrolling down past 300px
    Object.defineProperty(window, "scrollY", { value: 500, writable: true });
    fireEvent.scroll(window);

    const backToTopBtn = screen.getByLabelText(/Scroll back to top/i);
    expect(backToTopBtn).toBeInTheDocument();

    // Click it: must invoke window.scrollTo({ top: 0, behavior: 'smooth' })
    fireEvent.click(backToTopBtn);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });

    scrollToSpy.mockRestore();
  });
});
