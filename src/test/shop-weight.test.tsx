import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { CartProvider, useCart } from "@/lib/cart";
import { Route } from "@/routes/shop";

function CartSelection() {
  const { items } = useCart();
  return <output>{items.map((item) => item.name + " " + item.weight).join(", ")}</output>;
}

it("prices each menu selection independently and adds the selected pack", () => {
  const Shop = Route.options.component!;
  render(<CartProvider><Shop /><CartSelection /></CartProvider>);
  const select = screen.getByLabelText("Weight for Mamidi Kaya Pickle");
  const row = within(select.closest("li")!);
  expect(select).toHaveValue("1kg");
  expect(row.getByText("\u20b9600")).toBeInTheDocument();
  fireEvent.change(select, { target: { value: "500g" } });
  expect(row.getByText("\u20b9300")).toBeInTheDocument();
  fireEvent.change(select, { target: { value: "250g" } });
  expect(row.getByText("\u20b9150")).toBeInTheDocument();
  expect(screen.getByLabelText("Weight for Kalakand")).toHaveValue("1kg");
  expect(screen.queryByLabelText("Weight for Putharekulu (Sugar)")).toBeNull();
  fireEvent.click(row.getByLabelText("Add Mamidi Kaya Pickle to cart"));
  expect(screen.getByText("Mamidi Kaya Pickle 250g")).toBeInTheDocument();
});
