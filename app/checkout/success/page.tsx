"use client";

import Link from "next/link";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("order");
  const trackingNumber = searchParams.get("tracking");

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold mb-3">Order Placed!</h1>
        <p className="text-foreground/60 text-sm mb-8 max-w-sm">
          Thank you for your purchase. Your order has been placed and will be delivered soon.
        </p>
        {orderNumber && (
          <p className="text-sm mb-2">
            Order Number: <span className="font-semibold">{orderNumber}</span>
          </p>
        )}
        {trackingNumber && (
          <p className="text-sm mb-8">
            Tracking Number: <span className="font-semibold">{trackingNumber}</span>
          </p>
        )}
        <Link href="/">
          <button className="rounded-full bg-black text-white px-10 py-4 text-sm font-medium hover:opacity-90 transition">
            Continue Shopping
          </button>
        </Link>
      </div>
    </ProtectedRoute>
  );
}

export default function OrderSuccess() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}