"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronRight, Lock, Check, ChevronDown, ChevronUp } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice, isFreeShipping, generateOrderId } from "@/lib/utils";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_METHODS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ShippingMethod } from "@/types";

/* ── Schemas ── */
const contactSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  newsletter: z.boolean().optional(),
});

const shippingSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  address1: z.string().min(1, "Address is required"),
  address2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State / Province is required"),
  zip: z.string().min(1, "ZIP / Postal code is required"),
  country: z.string().min(1, "Country is required"),
  phone: z.string().optional(),
  shippingMethodId: z.string(),
  couponCode: z.string().optional(),
});

type ContactData = z.infer<typeof contactSchema>;
type ShippingData = z.infer<typeof shippingSchema>;

type Step = 1 | 2 | 3;

const COUNTRIES = [
  "United States", "United Kingdom", "Canada", "Australia",
  "Germany", "France", "Netherlands", "Sweden", "Spain", "Italy",
  "Belgium", "Switzerland", "Austria", "Denmark", "Norway", "Finland",
  "New Zealand", "Ireland", "Portugal", "Poland",
];

const STEP_LABELS = ["Contact", "Shipping", "Payment"];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>(1);
  const [contact, setContact] = useState<ContactData | null>(null);
  const [shipping, setShipping] = useState<ShippingData | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<ShippingMethod>(SHIPPING_METHODS[0]);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [placing, setPlacing] = useState(false);

  /* Redirect if cart is empty */
  useEffect(() => {
    if (items.length === 0) router.replace("/cart");
  }, [items, router]);

  const subtotal = getSubtotal();
  const shippingCost = isFreeShipping(subtotal, FREE_SHIPPING_THRESHOLD)
    ? 0
    : selectedMethod.price;
  const total = subtotal + shippingCost;

  /* ── Step 1: Contact form ── */
  const {
    register: regContact,
    handleSubmit: handleContact,
    formState: { errors: contactErrors },
  } = useForm<ContactData>({ resolver: zodResolver(contactSchema) });

  /* ── Step 2: Shipping form ── */
  const {
    register: regShip,
    handleSubmit: handleShip,
    formState: { errors: shipErrors },
    setValue: setShipValue,
  } = useForm<ShippingData>({
    resolver: zodResolver(shippingSchema),
    defaultValues: { shippingMethodId: SHIPPING_METHODS[0].id, country: "United States" },
  });

  const onContact = (data: ContactData) => {
    setContact(data);
    setStep(2);
  };

  const onShipping = (data: ShippingData) => {
    setShipping(data);
    setStep(3);
  };

  const onPlaceOrder = () => {
    if (!contact || !shipping) return;
    setPlacing(true);

    const orderId = generateOrderId();
    const order = {
      id: orderId,
      email: contact.email,
      shippingAddress: shipping,
      items,
      subtotal,
      shippingCost,
      discount: 0,
      total,
      shippingMethod: selectedMethod,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(`butai-order-${orderId}`, JSON.stringify(order));

    setTimeout(() => {
      clearCart();
      router.push(`/checkout/success?id=${orderId}&total=${total.toFixed(2)}`);
    }, 1200);
  };

  if (items.length === 0) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* ── Checkout header ── */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="font-display text-2xl tracking-widest hover:text-primary transition-colors">
            BUTAI
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Lock size={12} />
            Secure Checkout
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10 lg:gap-16">

          {/* ── Left: form ── */}
          <div>
            {/* Step indicator */}
            <nav className="flex items-center gap-1 mb-10">
              {STEP_LABELS.map((label, i) => {
                const s = (i + 1) as Step;
                const done = step > s;
                const active = step === s;
                return (
                  <div key={label} className="flex items-center gap-1">
                    <button
                      onClick={() => done && setStep(s)}
                      disabled={!done}
                      className={cn(
                        "flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase transition-colors",
                        active ? "text-foreground" : done ? "text-primary cursor-pointer hover:underline" : "text-muted-foreground/40 cursor-default"
                      )}
                    >
                      <span className={cn(
                        "w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-black border transition-colors",
                        active ? "bg-foreground text-background border-foreground" :
                        done ? "bg-primary text-primary-foreground border-primary" :
                        "border-border text-muted-foreground/40"
                      )}>
                        {done ? <Check size={9} /> : s}
                      </span>
                      {label}
                    </button>
                    {i < STEP_LABELS.length - 1 && (
                      <ChevronRight size={12} className="text-border mx-1" />
                    )}
                  </div>
                );
              })}
            </nav>

            {/* ── Step 1: Contact ── */}
            {step === 1 && (
              <form onSubmit={handleContact(onContact)} className="space-y-5">
                <SectionTitle>Contact Information</SectionTitle>

                <FormField label="Email Address" error={contactErrors.email?.message} required>
                  <input
                    type="email"
                    {...regContact("email")}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={inputCls(!!contactErrors.email)}
                  />
                </FormField>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <div className="relative">
                    <input type="checkbox" {...regContact("newsletter")} className="sr-only peer" />
                    <div className="w-4 h-4 border border-border peer-checked:bg-primary peer-checked:border-primary transition-colors" />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Email me with news and offers
                  </span>
                </label>

                <div className="pt-2">
                  <button type="submit" className={btnPrimary}>
                    CONTINUE TO SHIPPING <ChevronRight size={14} />
                  </button>
                </div>
              </form>
            )}

            {/* ── Step 2: Shipping ── */}
            {step === 2 && (
              <form onSubmit={handleShip(onShipping)} className="space-y-5">
                {/* Contact summary */}
                <div className="flex items-center justify-between p-3 border border-border bg-surface text-xs">
                  <span className="text-muted-foreground">Contact</span>
                  <span>{contact?.email}</span>
                  <button type="button" onClick={() => setStep(1)} className="text-primary hover:underline">Change</button>
                </div>

                <SectionTitle>Shipping Address</SectionTitle>

                <div className="grid grid-cols-2 gap-4">
                  <FormField label="First Name" error={shipErrors.firstName?.message} required>
                    <input {...regShip("firstName")} autoComplete="given-name" className={inputCls(!!shipErrors.firstName)} />
                  </FormField>
                  <FormField label="Last Name" error={shipErrors.lastName?.message} required>
                    <input {...regShip("lastName")} autoComplete="family-name" className={inputCls(!!shipErrors.lastName)} />
                  </FormField>
                </div>

                <FormField label="Address" error={shipErrors.address1?.message} required>
                  <input {...regShip("address1")} autoComplete="address-line1" placeholder="Street address" className={inputCls(!!shipErrors.address1)} />
                </FormField>

                <FormField label="Apartment, suite, etc. (optional)">
                  <input {...regShip("address2")} autoComplete="address-line2" className={inputCls(false)} />
                </FormField>

                <div className="grid grid-cols-2 gap-4">
                  <FormField label="City" error={shipErrors.city?.message} required>
                    <input {...regShip("city")} autoComplete="address-level2" className={inputCls(!!shipErrors.city)} />
                  </FormField>
                  <FormField label="State / Province" error={shipErrors.state?.message} required>
                    <input {...regShip("state")} autoComplete="address-level1" className={inputCls(!!shipErrors.state)} />
                  </FormField>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <FormField label="ZIP / Postal Code" error={shipErrors.zip?.message} required>
                    <input {...regShip("zip")} autoComplete="postal-code" className={inputCls(!!shipErrors.zip)} />
                  </FormField>
                  <FormField label="Country" error={shipErrors.country?.message} required>
                    <select {...regShip("country")} className={inputCls(!!shipErrors.country)}>
                      {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </FormField>
                </div>

                <FormField label="Phone (optional)">
                  <input {...regShip("phone")} type="tel" autoComplete="tel" className={inputCls(false)} />
                </FormField>

                <div className="h-px bg-border" />

                {/* Shipping method */}
                <SectionTitle>Shipping Method</SectionTitle>
                <div className="space-y-2">
                  {SHIPPING_METHODS.map((method) => (
                    <label
                      key={method.id}
                      className={cn(
                        "flex items-center justify-between p-4 border cursor-pointer transition-colors",
                        selectedMethod.id === method.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-foreground/30"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors",
                          selectedMethod.id === method.id ? "border-primary" : "border-border"
                        )}>
                          {selectedMethod.id === method.id && (
                            <div className="w-2 h-2 rounded-full bg-primary" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{method.label}</p>
                          <p className="text-[11px] text-muted-foreground">{method.days}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold">
                        {isFreeShipping(subtotal, FREE_SHIPPING_THRESHOLD) && method.id === "standard"
                          ? <span className="text-green-400">FREE</span>
                          : formatPrice(method.price)}
                      </span>
                      <input
                        type="radio"
                        {...regShip("shippingMethodId")}
                        value={method.id}
                        className="sr-only"
                        onChange={() => { setSelectedMethod(method); setShipValue("shippingMethodId", method.id); }}
                      />
                    </label>
                  ))}
                </div>

                {/* Coupon */}
                <div className="h-px bg-border" />
                <FormField label="Promo Code (optional)">
                  <input {...regShip("couponCode")} placeholder="Enter code" className={inputCls(false)} />
                </FormField>

                <div className="pt-2">
                  <button type="submit" className={btnPrimary}>
                    CONTINUE TO PAYMENT <ChevronRight size={14} />
                  </button>
                </div>
              </form>
            )}

            {/* ── Step 3: Payment (Mock) ── */}
            {step === 3 && (
              <div className="space-y-5">
                {/* Previous summaries */}
                {[
                  { label: "Contact", value: contact?.email ?? "", onEdit: () => setStep(1) },
                  { label: "Ship to", value: shipping ? `${shipping.address1}, ${shipping.city}, ${shipping.country}` : "", onEdit: () => setStep(2) },
                  { label: "Method", value: `${selectedMethod.label} — ${isFreeShipping(subtotal, FREE_SHIPPING_THRESHOLD) ? "FREE" : formatPrice(selectedMethod.price)}`, onEdit: () => setStep(2) },
                ].map(({ label, value, onEdit }) => (
                  <div key={label} className="flex items-center justify-between p-3 border border-border bg-surface text-xs gap-3">
                    <span className="text-muted-foreground flex-shrink-0">{label}</span>
                    <span className="truncate text-center">{value}</span>
                    <button onClick={onEdit} className="text-primary hover:underline flex-shrink-0">Change</button>
                  </div>
                ))}

                <SectionTitle>Payment</SectionTitle>

                {/* Mock card form */}
                <div className="border border-primary/30 bg-primary/5 rounded p-4 mb-2">
                  <p className="text-xs font-bold tracking-wider text-primary mb-1">🧪 DEMO MODE</p>
                  <p className="text-[11px] text-muted-foreground">
                    This is a mock checkout. No real payment will be processed. Click &quot;Place Order&quot; to simulate a successful order.
                  </p>
                </div>

                <FormField label="Name on Card" required>
                  <input
                    defaultValue={shipping ? `${shipping.firstName} ${shipping.lastName}` : ""}
                    readOnly
                    className={cn(inputCls(false), "text-muted-foreground")}
                  />
                </FormField>

                <FormField label="Card Number" required>
                  <input
                    value="•••• •••• •••• 4242"
                    readOnly
                    className={cn(inputCls(false), "text-muted-foreground font-mono tracking-widest")}
                  />
                </FormField>

                <div className="grid grid-cols-2 gap-4">
                  <FormField label="Expiry" required>
                    <input value="12/29" readOnly className={cn(inputCls(false), "text-muted-foreground")} />
                  </FormField>
                  <FormField label="CVV" required>
                    <input value="•••" readOnly className={cn(inputCls(false), "text-muted-foreground")} />
                  </FormField>
                </div>

                <div className="pt-2">
                  <button
                    onClick={onPlaceOrder}
                    disabled={placing}
                    className={cn(
                      btnPrimary,
                      "justify-center w-full",
                      placing && "opacity-70 cursor-not-allowed"
                    )}
                  >
                    {placing ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        PROCESSING…
                      </span>
                    ) : (
                      <>
                        <Lock size={13} />
                        PLACE ORDER — {formatPrice(total)}
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[10px] text-muted-foreground text-center">
                  By placing your order, you agree to our{" "}
                  <Link href="/policies/terms" className="text-primary hover:underline">Terms of Service</Link>
                  {" "}and{" "}
                  <Link href="/policies/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
                </p>
              </div>
            )}
          </div>

          {/* ── Right: order summary ── */}
          <div>
            {/* Mobile toggle */}
            <button
              className="lg:hidden w-full flex items-center justify-between p-4 border border-border bg-surface mb-4"
              onClick={() => setSummaryOpen((v) => !v)}
            >
              <span className="text-xs font-bold tracking-wider uppercase flex items-center gap-2">
                <span className="text-primary">Order Summary</span>
                <span className="text-muted-foreground font-normal">({items.length} items)</span>
              </span>
              <span className="flex items-center gap-2 text-sm font-bold">
                {formatPrice(total)}
                {summaryOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </span>
            </button>

            <div className={cn("lg:block", summaryOpen ? "block" : "hidden")}>
              <div className="border border-border bg-surface p-5 space-y-4 lg:sticky lg:top-24">
                <p className="font-display text-lg tracking-widest hidden lg:block">ORDER SUMMARY</p>

                {/* Items */}
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={`${item.productId}-${item.variantId}`} className="flex gap-3 text-sm">
                      <div className="relative w-14 h-18 flex-shrink-0 bg-surface-raised overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                          onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                        />
                        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-muted-foreground text-background text-[9px] font-black flex items-center justify-center rounded-full">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium leading-snug text-xs truncate">{item.name}</p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          {[item.color, item.size].filter(Boolean).join(" · ")}
                        </p>
                        <p className="text-xs font-bold mt-1">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="h-px bg-border" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? <span className="text-green-400 font-semibold">FREE</span> : formatPrice(shippingCost)}</span>
                  </div>
                </div>

                <div className="h-px bg-border" />

                <div className="flex justify-between font-bold">
                  <span className="text-sm">TOTAL</span>
                  <span className="text-lg">{formatPrice(total)}</span>
                </div>

                <div className="flex items-center justify-center gap-1 pt-1">
                  <Lock size={10} className="text-muted-foreground" />
                  <span className="text-[10px] text-muted-foreground tracking-wide">SSL encrypted checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Shared UI helpers ── */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-[11px] font-black tracking-[0.2em] uppercase text-muted-foreground border-b border-border pb-2">
      {children}
    </h2>
  );
}

function FormField({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] font-bold tracking-[0.1em] uppercase text-muted-foreground">
        {label}
        {required && <span className="text-primary ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-[11px] text-destructive">{error}</p>
      )}
    </div>
  );
}

const inputCls = (hasError: boolean) =>
  cn(
    "w-full bg-surface border px-3 py-2.5 text-sm",
    "focus:outline-none transition-colors",
    "placeholder:text-muted-foreground/40",
    hasError
      ? "border-destructive focus:border-destructive"
      : "border-border focus:border-primary"
  );

const btnPrimary =
  "flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-xs font-black tracking-[0.18em] uppercase hover:bg-primary/90 transition-all glow-red-sm";
