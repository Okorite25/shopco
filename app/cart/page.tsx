"use client";
import { Breadcrumbs } from "@/components/productdetails/Breadcrumbs";
import { Trash2, Minus, Plus, Tag, ArrowRight } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import Link from "next/link";

const Cart = () => {
  const { items, removeItem, updateQty } = useCart();

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = Math.round(subtotal * 0.2);
  const delivery = items.length > 0 ? 15 : 0;
  const total = subtotal - discount + delivery;

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
        <h1 className="mt-6 font-display text-3xl md:text-4xl font-bold">YOUR CART</h1>

        {items.length === 0 ? (
          <div className="mt-20 text-center text-foreground/50 text-lg">
            Your cart is empty.
          </div>
        ) : (
          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_440px]">
            {/* Items */}
            <div className="rounded-3xl border border-border p-4 md:p-6">
              {items.map((item, idx) => (
                <div key={item.id}>
                  <div className="flex gap-4">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-secondary md:h-32 md:w-32">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-bold md:text-lg">{item.name}</h3>
                          <p className="mt-1 text-sm">
                            Size: <span className="text-foreground/60">{item.size}</span>
                          </p>
                          <p className="text-sm">
                            Color: <span className="text-foreground/60">{item.color}</span>
                          </p>
                        </div>
                        <button onClick={() => removeItem(item.id)} aria-label="Remove">
                          <Trash2 size={20} className="text-destructive" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-end justify-between pt-2">
                        <span className="text-xl font-bold md:text-2xl">${item.price}</span>
                        <div className="flex items-center gap-4 rounded-full bg-secondary px-4 py-2">
                          <button onClick={() => updateQty(item.id, -1)} aria-label="Decrease">
                            <Minus size={14} />
                          </button>
                          <span className="min-w-[1ch] text-center text-sm font-medium">
                            {item.qty}
                          </span>
                          <button onClick={() => updateQty(item.id, 1)} aria-label="Increase">
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  {idx < items.length - 1 && <hr className="my-5 border-border" />}
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="h-fit rounded-3xl border border-border p-5 md:p-6">
              <h2 className="font-bold text-xl md:text-2xl">Order Summary</h2>
              <div className="mt-5 space-y-4">
                <div className="flex justify-between">
                  <span className="text-foreground/60">Subtotal</span>
                  <span className="font-bold">${subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/60">Discount (-20%)</span>
                  <span className="font-bold text-destructive">-${discount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/60">Delivery Fee</span>
                  <span className="font-bold">${delivery}</span>
                </div>
                <hr className="border-border" />
                <div className="flex items-center justify-between text-lg">
                  <span>Total</span>
                  <span className="text-2xl font-bold">${total}</span>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <div className="flex flex-1 items-center gap-2 rounded-full bg-secondary px-4 py-3">
                  <Tag size={18} className="opacity-50" />
                  <input
                    placeholder="Add promo code"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-foreground/40"
                  />
                </div>
                <button className="rounded-full bg-foreground px-7 text-sm font-medium text-background hover:opacity-90">
                  Apply
                </button>
              </div>

              <Link href="/checkout" className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-foreground py-4 text-sm font-medium text-background hover:opacity-90">
                Go to Checkout <ArrowRight size={18} />
              </Link>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
};

export default Cart;