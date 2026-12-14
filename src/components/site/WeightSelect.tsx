import { packWeights } from "@/lib/pricing";

type WeightSelectProps = {
  name: string;
  weight: string;
  onChange: (weight: string) => void;
};

export function WeightSelect({ name, weight, onChange }: WeightSelectProps) {
  return (
    <select
      aria-label={`Weight for ${name}`}
      value={weight}
      onChange={(event) => onChange(event.target.value)}
      className="rounded-full border border-border bg-secondary px-2 py-1 text-xs font-medium text-chocolate"
    >
      {packWeights.map((size) => (
        <option key={size} value={size}>{size === "1kg" ? "1 kg" : size.replace("g", " g")}</option>
      ))}
    </select>
  );
}
