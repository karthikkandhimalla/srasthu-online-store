import { useState, useEffect, useRef } from "react";
import { X, MessageCircle, AlertCircle, QrCode, ShieldCheck, MapPin, User, Phone } from "lucide-react";
import { useCart, type CustomerInfo } from "@/lib/cart";
import { getProductPrice } from "@/lib/menu";
import { toast } from "sonner";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
});

const kgByWeight: Record<string, number> = { "250g": 0.25, "500g": 0.5, "1kg": 1 };

function calculateLine(price: string | undefined, weight: string, quantity: number) {
  const match = price?.replaceAll(",", "").match(/^(?:Extra )?\u20b9(\d+)(?:[ /](.+))?$/);
  if (!match) return { unit: weight, amount: null };

  const rate = Number(match[1]);
  const unit = price?.startsWith("Extra ") ? "extra" : (match[2] ?? "kg");
  if (unit === "kg") {
    const kilos = kgByWeight[weight];
    return { unit: weight, amount: kilos ? rate * kilos * quantity : null };
  }
  if (["piece", "each", "plate", "cup", "200g packet", "extra"].includes(unit)) {
    return { unit, amount: rate * quantity };
  }
  return { unit: weight, amount: null };
}

const upiId = "Q132195282@ybl";
const paymentTarget = `pay?pa=${encodeURIComponent(upiId)}&pn=PhonePeMerchant&cu=INR`;

type FormErrors = {
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
};

export function CheckoutModal() {
  const qrDialog = useRef<HTMLDialogElement>(null);
  const { isCheckoutOpen, closeCheckout, items, count, generateOrderWhatsAppUrl } = useCart();

  const [formData, setFormData] = useState<CustomerInfo>({
    name: "",
    phone: "",
    address: "",
    city: "Warangal",
    pincode: "",
    instructions: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !qrDialog.current?.open) closeCheckout();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCheckoutOpen, closeCheckout]);

  if (!isCheckoutOpen) return null;

  const android = /Android/i.test(navigator.userAgent);
  const qrFallback = encodeURIComponent(new URL("/phonepe-qr.png", window.location.origin).href);

  function paymentLink(phonePe: boolean) {
    if (!android) return phonePe ? `phonepe://${paymentTarget}` : `upi://${paymentTarget}`;
    const app = phonePe ? "package=com.phonepe.app;" : "";
    return `intent://${paymentTarget}#Intent;scheme=upi;${app}S.browser_fallback_url=${qrFallback};end`;
  }

  const validate = (): boolean => {
    const errs: FormErrors = {};

    if (!formData.name.trim()) {
      errs.name = "Full name is required";
    }

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!cleanPhone || cleanPhone.length < 10) {
      errs.phone = "Enter a valid 10-digit mobile number";
    }

    if (!formData.address.trim()) {
      errs.address = "Delivery address is required";
    }

    if (!formData.city.trim()) {
      errs.city = "City is required";
    }

    const cleanPin = formData.pincode.replace(/\D/g, "");
    if (!cleanPin || cleanPin.length !== 6) {
      errs.pincode = "Enter a valid 6-digit PIN code";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      toast.error("Please fill in all required delivery details");
      return;
    }

    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    const whatsappUrl = generateOrderWhatsAppUrl(formData);

    // Open WhatsApp in a new tab/window
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    toast.success("Order summary generated! Please send the message on WhatsApp.");
    closeCheckout();
  };

  const lines = items.map((item) => ({
    item,
    ...calculateLine(getProductPrice(item.name) ?? item.price, item.weight, item.quantity),
  }));
  const total = lines.reduce((sum, line) => sum + (line.amount ?? 0), 0);
  const needsQuote = lines.some((line) => line.amount === null);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-chocolate/60 backdrop-blur-xs transition-opacity"
        onClick={closeCheckout}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <aside
        role="dialog"
        aria-label="Checkout and Delivery Details"
        aria-modal="true"
        className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border bg-card p-6 md:p-8 shadow-2xl animate-scale-in"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-chocolate">Delivery Details</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Review order of {count} item{count > 1 ? "s" : ""} from Sri Rasthu Swagruha Foods
            </p>
          </div>
          <button
            onClick={closeCheckout}
            aria-label="Close checkout"
            className="flex size-9 items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Order Summary Strip */}
        <div className="my-4 rounded-2xl bg-secondary/80 p-4 border border-border">
          <p className="text-xs font-semibold text-chocolate uppercase tracking-wider mb-2">Order Items:</p>
          <div className="max-h-28 overflow-y-auto divide-y divide-border/60 text-xs text-muted-foreground">
            {lines.map(({ item, unit, amount }) => (
              <div key={`${item.name}-${item.weight}`} className="flex justify-between gap-3 py-1.5">
                <span className="font-medium text-chocolate">
                  {item.name} ({unit}) &times; {item.quantity}
                </span>
                <span className="shrink-0 font-semibold tabular-nums text-primary">
                  {amount === null ? "Price on request" : currency.format(amount)}
                </span>
              </div>
            ))}
          </div>
          <div
            className="-mx-2 mt-1 flex items-center justify-between gap-3 rounded-lg bg-[#f7e6c8] px-2 py-2 text-xs"
            aria-live="polite"
          >
            <span className="font-semibold text-chocolate">
              {needsQuote && total > 0 ? "Total (priced items only)" : "Total"}
            </span>
            <span className="shrink-0 font-bold tabular-nums text-primary">
              {needsQuote && total === 0 ? "Price on request" : currency.format(total)}
            </span>
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground/80 italic">
            *Final pricing and delivery charges are confirmed directly by the store owner on WhatsApp.
          </p>
        </div>

        {/* Delivery Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {/* Customer Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1">
              Your Name *
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Ramesh Reddy"
                className={`w-full rounded-xl border bg-secondary py-2.5 pl-10 pr-4 text-sm font-medium text-chocolate focus:border-primary focus:outline-none transition-colors ${
                  errors.name ? "border-destructive" : "border-border"
                }`}
              />
            </div>
            {errors.name && <p className="text-[11px] text-destructive mt-1">{errors.name}</p>}
          </div>

          {/* Mobile Number */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1">
              Mobile Number (WhatsApp) *
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="e.g. 9876543210"
                maxLength={10}
                className={`w-full rounded-xl border bg-secondary py-2.5 pl-10 pr-4 text-sm font-medium text-chocolate focus:border-primary focus:outline-none transition-colors ${
                  errors.phone ? "border-destructive" : "border-border"
                }`}
              />
            </div>
            {errors.phone && <p className="text-[11px] text-destructive mt-1">{errors.phone}</p>}
          </div>

          {/* Delivery Address */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1">
              Delivery Address *
            </label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-3 size-4 text-muted-foreground" />
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Door / Flat No, Street, Landmark"
                rows={2}
                className={`w-full rounded-xl border bg-secondary py-2.5 pl-10 pr-4 text-sm font-medium text-chocolate focus:border-primary focus:outline-none transition-colors ${
                  errors.address ? "border-destructive" : "border-border"
                }`}
              />
            </div>
            {errors.address && <p className="text-[11px] text-destructive mt-1">{errors.address}</p>}
          </div>

          {/* City and PIN Code */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1">
                City / Town *
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="e.g. Warangal / Hanamkonda"
                className={`w-full rounded-xl border bg-secondary py-2.5 px-3 text-sm font-medium text-chocolate focus:border-primary focus:outline-none transition-colors ${
                  errors.city ? "border-destructive" : "border-border"
                }`}
              />
              {errors.city && <p className="text-[11px] text-destructive mt-1">{errors.city}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1">
                PIN Code *
              </label>
              <input
                type="text"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                placeholder="e.g. 506001"
                maxLength={6}
                className={`w-full rounded-xl border bg-secondary py-2.5 px-3 text-sm font-medium text-chocolate focus:border-primary focus:outline-none transition-colors ${
                  errors.pincode ? "border-destructive" : "border-border"
                }`}
              />
              {errors.pincode && <p className="text-[11px] text-destructive mt-1">{errors.pincode}</p>}
            </div>
          </div>

          {/* Additional Instructions */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-1">
              Order Notes / Special Requests (Optional)
            </label>
            <input
              type="text"
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              placeholder="e.g. Festival gift packing, low spicy pickles..."
              className="w-full rounded-xl border border-border bg-secondary py-2.5 px-3 text-sm font-medium text-chocolate focus:border-primary focus:outline-none transition-colors"
            />
          </div>

          <section className="rounded-2xl border border-violet-200 bg-white p-3.5">
            <h3 className="flex items-center gap-3 text-sm font-semibold text-chocolate">
              <QrCode className="size-4 text-violet-800" />
              Pay by PhonePe or UPI
            </h3>
            <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row">
              <button
                type="button"
                aria-label="Zoom in on payment QR code"
                onClick={() => qrDialog.current?.showModal()}
                className="w-52 max-w-full shrink-0 cursor-zoom-in rounded-lg"
              >
                <img src="/phonepe-qr.png" alt="Sri Rasthu UPI QR code" width={960} height={1280} />
              </button>
              <dialog
                ref={qrDialog}
                aria-label="Sri Rasthu payment QR code"
                className="m-auto rounded-xl bg-white backdrop:bg-black/75"
                onClick={() => qrDialog.current?.close()}
              >
                <button
                  type="button"
                  aria-label="Close enlarged QR code"
                  className="block cursor-zoom-out"
                >
                  <img
                    src="/phonepe-qr.png"
                    alt="Scan to pay Sri Rasthu with a UPI app"
                    className="max-h-[88dvh] max-w-[92vw] object-contain"
                  />
                  <X className="absolute right-2 top-2 size-8 rounded-full bg-white p-1 text-chocolate" />
                </button>
              </dialog>
              <div className="flex flex-col gap-2 text-center text-sm">
                <p className="font-semibold text-chocolate">UPI ID: {upiId}</p>
                <p className="text-xs text-muted-foreground">
                  Scan the QR with your UPI app. Share your receipt on WhatsApp for verification.
                </p>
                <a
                  href={paymentLink(true)}
                  className="rounded-full bg-[#5f259f] px-4 py-3 font-semibold text-white"
                >
                  Open PhonePe
                </a>
                <a
                  href={paymentLink(false)}
                  className="py-2 font-medium text-violet-800 underline"
                >
                  Open a UPI app
                </a>
              </div>
            </div>
          </section>

          {/* Notice */}
          <div className="flex items-start gap-2.5 rounded-2xl border border-primary/20 bg-primary/5 p-3.5 text-xs text-chocolate/80">
            <ShieldCheck className="size-4 shrink-0 text-primary mt-0.5" />
            <span>
              Clicking below opens WhatsApp with your complete order details pre-filled. You must press <strong>Send</strong> in WhatsApp to submit your order to our kitchen.
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-4 text-base font-semibold text-white shadow-lift hover:bg-emerald-700 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
          >
            <MessageCircle className="size-5" />
            Proceed to Send Order via WhatsApp
          </button>
        </form>
      </aside>
    </div>
  );
}
