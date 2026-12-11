import { useState, useEffect } from "react";
import { X, MessageCircle, AlertCircle, QrCode, ShieldCheck, MapPin, User, Phone } from "lucide-react";
import { useCart, type CustomerInfo } from "@/lib/cart";
import { getProductPrice } from "@/lib/menu";
import { toast } from "sonner";

type FormErrors = {
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  pincode?: string;
};

export function CheckoutModal() {
  const { isCheckoutOpen, closeCheckout, items, count, generateOrderWhatsAppUrl } = useCart();

  const [formData, setFormData] = useState<CustomerInfo>({
    name: "",
    phone: "",
    address: "",
    city: "Warangal",
    pincode: "",
    instructions: "",
    paymentMethod: "whatsapp_confirm",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCheckout();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCheckoutOpen, closeCheckout]);

  if (!isCheckoutOpen) return null;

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
            {items.map((item) => (
              <div key={`${item.name}-${item.weight}`} className="py-1.5 flex justify-between">
                <span className="font-medium text-chocolate">
                  {item.name} ({item.weight}) × {item.quantity}
                </span>
                <span className="text-primary font-semibold">{item.price || getProductPrice(item.name) || "Price on request"}</span>
              </div>
            ))}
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

          {/* Payment Method Selector */}
          <div className="pt-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-chocolate mb-2">
              Payment & Order Option
            </label>
            <div className="space-y-2.5">
              {/* WhatsApp Standard Option */}
              <label
                className={`flex items-start gap-3 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  formData.paymentMethod === "whatsapp_confirm"
                    ? "border-emerald-600 bg-emerald-50/50"
                    : "border-border bg-secondary/50 hover:border-primary/50"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="whatsapp_confirm"
                  checked={formData.paymentMethod === "whatsapp_confirm"}
                  onChange={() => setFormData({ ...formData, paymentMethod: "whatsapp_confirm" })}
                  className="mt-1 size-4 accent-emerald-600"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-chocolate text-sm">
                      Direct WhatsApp Order & Confirmation
                    </span>
                    <span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-bold">
                      Recommended
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Order is sent to Sri Rasthu WhatsApp (8179503423). Store confirms item weights, exact total, and packing.
                  </p>
                </div>
              </label>

              {/* PhonePe Advance Payment Option (Awaiting QR Configuration) */}
              <label
                className={`flex items-start gap-3 p-3.5 rounded-2xl border transition-all cursor-pointer ${
                  formData.paymentMethod === "phonepe_advance"
                    ? "border-primary bg-primary/5"
                    : "border-border bg-secondary/50 hover:border-primary/50"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="phonepe_advance"
                  checked={formData.paymentMethod === "phonepe_advance"}
                  onChange={() => setFormData({ ...formData, paymentMethod: "phonepe_advance" })}
                  className="mt-1 size-4 accent-primary"
                />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-chocolate text-sm flex items-center gap-1.5">
                      <QrCode className="size-4 text-primary" /> PhonePe Advance Payment
                    </span>
                    <span className="rounded-full bg-amber-100 text-amber-900 border border-amber-300 px-2 py-0.5 text-[10px] font-semibold">
                      Awaiting Store QR Configuration
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Advance amount is decided by the owner based on package weight. Once the official PhonePe QR is configured by the owner, you will scan and share the receipt on WhatsApp. Payment is verified manually.
                  </p>
                </div>
              </label>
            </div>
          </div>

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
