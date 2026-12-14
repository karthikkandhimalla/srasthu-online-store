export const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
});

const kgByWeight: Record<string, number> = { "1kg": 1, "500g": 0.5, "250g": 0.25 };
export const packWeights = Object.keys(kgByWeight);

export function calculateLine(price: string | undefined, weight: string, quantity: number) {
  const match = price?.replaceAll(",", "").match(/^(?:Extra )?\u20b9(\d+)(?:[ /](.+))?$/);
  if (!match) return { unit: weight, amount: null };

  const rate = Number(match[1]);
  const unit = price?.startsWith("Extra ") ? "extra" : (match[2] ?? "kg");
  if (unit === "kg") {
    const kilos = kgByWeight[weight];
    return { unit: weight, amount: kilos ? rate * kilos * quantity : null };
  }
  if (["box", "piece", "each", "plate", "cup", "litre", "200g packet", "extra"].includes(unit)) {
    return { unit, amount: rate * quantity };
  }
  return { unit: weight, amount: null };
}


export function orderUnit(price: string | undefined, weight = "1kg") {
  return calculateLine(price, weight, 1).unit;
}

export function packPrice(price: string | undefined, weight: string) {
  if (!price?.endsWith("/kg") || weight === "1kg") return price;
  const { amount } = calculateLine(price, weight, 1);
  return amount === null ? undefined : `${currency.format(amount)}/${weight}`;
}
