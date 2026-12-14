import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { categories, getProductPrice, liveCounter } from "@/lib/menu";
import { CartProvider, useCart } from "@/lib/cart";
import { SearchOverlay } from "@/components/site/SearchOverlay";
import { CheckoutModal } from "@/components/site/CheckoutModal";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children, ...props }: { to: string; children?: React.ReactNode; [key: string]: unknown }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

function PriceHarness() {
  const { openSearch, openCheckout, addItem } = useCart();
  return (
    <div>
      <button
        onClick={() =>
          addItem({
            name: "Gulab Jamun",
            category: "Traditional Sweets",
            image: "/test.jpg",
            weight: "500g",
          })
        }
      >
        Add Gulab Jamun
      </button>
      <button onClick={openSearch}>Open Search</button>
      <button onClick={openCheckout}>Open Checkout</button>
      <SearchOverlay />
      <CheckoutModal />
    </div>
  );
}

describe("Updated product catalogue and pricing", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("matches expected category counts and keeps Home Food & Live Counter intact", () => {
    const byId = Object.fromEntries(categories.map((c) => [c.id, c]));

    expect(byId["sweets"]?.items).toHaveLength(26);
    expect(byId["home-food"]?.items).toHaveLength(21);
    expect(byId["namkeen"]?.items).toHaveLength(15);
    expect(byId["namkeen"]?.items).toContain("Roasted Makhana Dry Fruit Kaara");
    expect(byId["pickles"]?.items).toHaveLength(19);
    expect(byId["podi"]?.items).toHaveLength(13);
    expect(byId["bengali"]?.items).toHaveLength(10);
    expect(byId["premium"]?.items).toHaveLength(15);
    expect(byId["bulk"]?.items).toHaveLength(9);
    expect(liveCounter).toHaveLength(5);

    const allNames = categories.flatMap((c) => c.items);
    expect(new Set(allNames).size).toBe(allNames.length);
  });

  it("exposes approved prices and removes unlisted products", () => {
    expect(getProductPrice("Kalakand")).toBe("₹520/kg");
    expect(getProductPrice("Kaju Chocolate Ball")).toBe("₹1,200/kg");
    expect(getProductPrice("Gulab Jamun")).toBe("₹480/kg");
    expect(getProductPrice("Kala Jamun")).toBe("₹480/kg");
    expect(getProductPrice("Jamun Sandwich")).toBe("₹600/kg");
    expect(getProductPrice("Mamidi Kaya Pickle")).toBe("₹600/kg");
    expect(getProductPrice("Karivepaku Karam")).toBe("₹700/kg");
    expect(getProductPrice("Pomegranate Blush")).toBe("₹80/piece");
    expect(getProductPrice("Coconut Junnu in Coconut Shell")).toBe("₹100/piece");
    expect(getProductPrice("Ariselu")).toBe("₹360/kg");
    expect(getProductPrice("Rose Cakes / Cookies")).toBe("₹90/200g packet");
    expect(getProductPrice("Minapappu Murukulu")).toBe("₹360/kg");
    expect(getProductPrice("Carrot Murukulu")).toBe("₹360/kg");
    expect(getProductPrice("Palli Garelu (Karappodi)")).toBe("₹360/kg");
    expect(getProductPrice("Palli Garelu (Pachi Mirchi Karam)")).toBe("₹360/kg");
    expect(getProductPrice("Beetroot Garelu")).toBe("₹360/kg");
    expect(getProductPrice("Garijelu (Kobbari Chakkara)")).toBe("₹400/kg");
    expect(getProductPrice("Garijelu (Nuvvula Bellam)")).toBe("₹400/kg");

    const allNames = categories.flatMap((c) => c.items);
    for (const removed of [
      "Nuts Kara",
      "Angoor Malai",
      "Pomegranate Blueberry",
      "Flavoured Junnu",
      "All Veg Pickles",
      "All Podis",
    ]) {
      expect(allNames).not.toContain(removed);
    }
  });

  it("shows updated prices in SearchOverlay and WhatsApp checkout", () => {
    const windowOpenSpy = vi.spyOn(window, "open").mockImplementation(() => null);

    render(
      <CartProvider>
        <PriceHarness />
      </CartProvider>
    );

    fireEvent.click(screen.getByText("Open Search"));
    const input = screen.getByPlaceholderText(/Search ariselu/i);
    fireEvent.change(input, { target: { value: "Gulab Jamun" } });
    expect(screen.getByText("Gulab Jamun")).toBeInTheDocument();
    expect(screen.getByText("₹480/kg")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Add Gulab Jamun"));
    fireEvent.click(screen.getByText("Open Checkout"));
    expect(screen.getAllByText("₹480/kg").length).toBeGreaterThanOrEqual(1);

    fireEvent.change(screen.getByPlaceholderText(/e.g. Ramesh Reddy/i), { target: { value: "Sita" } });
    fireEvent.change(screen.getByPlaceholderText(/e.g. 9876543210/i), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByPlaceholderText(/Door \/ Flat No/i), { target: { value: "Main Road" } });
    fireEvent.change(screen.getByPlaceholderText(/e.g. 506001/i), { target: { value: "506001" } });
    fireEvent.click(screen.getByRole("button", { name: /Proceed to Send Order via WhatsApp/i }));

    expect(windowOpenSpy).toHaveBeenCalledTimes(1);
    const url = decodeURIComponent(windowOpenSpy.mock.calls[0]?.[0] as string);
    expect(url).toContain("Gulab Jamun [500g] × 1 (₹240/500g)");

    windowOpenSpy.mockRestore();
  });
});
