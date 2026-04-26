"use client";
import { useState } from "react";
import { Breadcrumbs } from "@/components/productdetails/Breadcrumbs";
import { useCart } from "@/app/context/CartContext";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { createOrder } from "@/app/lib/orderAPI";

type Step = "shipping" | "payment" | "review";

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState<Step>("shipping");
  const [orderError, setOrderError] = useState("");
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const [shipping, setShipping] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const [payment, setPayment] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = Math.round(subtotal * 0.2);
  const delivery = items.length > 0 ? 15 : 0;
  const total = subtotal - discount + delivery;

  const handlePlaceOrder = async () => {
    if (items.length === 0) {
      setOrderError("Your cart is empty.");
      return;
    }

    setOrderError("");
    setIsPlacingOrder(true);

    try {
      const response = await createOrder({
        items,
        shipping,
        payment,
      });

      clearCart();
      const query = new URLSearchParams({
        order: response.orderNumber,
        tracking: response.trackingNumber,
      }).toString();

      router.push(`/checkout/success?${query}`);
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Could not place order. Please try again.";
      setOrderError(message);
    } finally {
      setIsPlacingOrder(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-white">
        <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Cart", to: "/cart" },
            { label: "Checkout" },
          ]}
        />
        <h1 className="mt-6 text-3xl md:text-4xl font-bold">CHECKOUT</h1>

        {/* Steps indicator */}
        <div className="flex items-center gap-2 mt-6 text-sm">
          {(["shipping", "payment", "review"] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <button
                onClick={() => setStep(s)}
                className={`flex items-center gap-2 font-medium capitalize ${
                  step === s ? "text-black" : "text-foreground/40"
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    step === s ? "bg-black text-white" : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {i + 1}
                </span>
                {s}
              </button>
              {i < 2 && <span className="text-gray-300">—</span>}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Left — Forms */}
          <div>
            {/* SHIPPING */}
            {step === "shipping" && (
              <div className="rounded-3xl border border-border p-6">
                <h2 className="font-bold text-xl mb-6">Shipping Information</h2>
                <div className="grid gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-foreground/60 mb-1 block">Full Name</label>
                      <input
                        value={shipping.fullName}
                        onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                        className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-foreground/60 mb-1 block">Email</label>
                      <input
                        value={shipping.email}
                        onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                        className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-foreground/60 mb-1 block">Address</label>
                    <input
                      value={shipping.address}
                      onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                      className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="text-xs font-medium text-foreground/60 mb-1 block">City</label>
                      <input
                        value={shipping.city}
                        onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                        className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-foreground/60 mb-1 block">State</label>
                      <input
                        value={shipping.state}
                        onChange={(e) => setShipping({ ...shipping, state: e.target.value })}
                        placeholder="NY"
                        className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-foreground/60 mb-1 block">ZIP</label>
                      <input
                        value={shipping.zip}
                        onChange={(e) => setShipping({ ...shipping, zip: e.target.value })}
                        className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-foreground/60 mb-1 block">Country</label>
                    <input
                      value={shipping.country}
                      onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
                      className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                </div>
                <button
                  onClick={() => setStep("payment")}
                  className="mt-6 w-full rounded-full bg-black text-white py-4 text-sm font-medium hover:opacity-90 transition"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* PAYMENT */}
            {step === "payment" && (
              <div className="rounded-3xl border border-border p-6">
                <h2 className="font-bold text-xl mb-6">Payment Details</h2>
                <div className="grid gap-4">
                  <div>
                    <label className="text-xs font-medium text-foreground/60 mb-1 block">Name on Card</label>
                    <input
                      value={payment.cardName}
                      onChange={(e) => setPayment({ ...payment, cardName: e.target.value })}
                      className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-foreground/60 mb-1 block">Card Number</label>
                    <input
                      value={payment.cardNumber}
                      onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })}
                      maxLength={19}
                      className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-foreground/60 mb-1 block">Expiry Date</label>
                      <input
                        value={payment.expiry}
                        onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                        maxLength={5}
                        className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-foreground/60 mb-1 block">CVV</label>
                      <input
                        value={payment.cvv}
                        onChange={(e) => setPayment({ ...payment, cvv: e.target.value })}
                        maxLength={3}
                        className="w-full border border-border rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep("shipping")}
                    className="flex-1 rounded-full border border-border py-4 text-sm font-medium hover:bg-secondary transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep("review")}
                    className="flex-1 rounded-full bg-black text-white py-4 text-sm font-medium hover:opacity-90 transition"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* REVIEW */}
            {step === "review" && (
              <div className="rounded-3xl border border-border p-6">
                <h2 className="font-bold text-xl mb-6">Review Your Order</h2>
                {orderError && (
                  <p className="text-sm text-red-500 mb-4">{orderError}</p>
                )}
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
                        <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-foreground/60">Size: {item.size} · Color: {item.color}</p>
                        <p className="text-xs text-foreground/60">Qty: {item.qty}</p>
                      </div>
                      <p className="font-bold text-sm">${item.price * item.qty}</p>
                    </div>
                  ))}
                </div>

                <hr className="my-5 border-border" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Shipping to</span>
                    <span className="font-medium">{shipping.city}, {shipping.country}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-foreground/60">Payment</span>
                    <span className="font-medium">**** **** **** {payment.cardNumber.slice(-4)}</span>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep("payment")}
                    className="flex-1 rounded-full border border-border py-4 text-sm font-medium hover:bg-secondary transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isPlacingOrder}
                    className="flex-1 rounded-full bg-black text-white py-4 text-sm font-medium hover:opacity-90 transition"
                  >
                    {isPlacingOrder ? "Placing Order..." : "Place Order"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right — Order Summary */}
          <aside className="h-fit rounded-3xl border border-border p-5">
            <h2 className="font-bold text-xl mb-5">Order Summary</h2>
            <div className="space-y-3 text-sm">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <span className="text-foreground/60">{item.name} x{item.qty}</span>
                  <span className="font-medium">${item.price * item.qty}</span>
                </div>
              ))}
            </div>
            <hr className="my-4 border-border" />
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-foreground/60">Subtotal</span>
                <span className="font-bold">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/60">Discount (-20%)</span>
                <span className="font-bold text-red-500">-${discount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/60">Delivery Fee</span>
                <span className="font-bold">${delivery}</span>
              </div>
              <hr className="border-border" />
              <div className="flex justify-between text-base">
                <span>Total</span>
                <span className="text-xl font-bold">${total}</span>
              </div>
            </div>
          </aside>
        </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}