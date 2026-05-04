"use client";
import { X } from "lucide-react";
import { useState } from "react";

export default function TopBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-black text-white text-center text-xs sm:text-sm py-2 px-6 sm:px-4 relative font-satoshi">
      
      {/* Content */}
      <p className="pr-6 sm:pr-0">
        Sign up and get 20% off to your first order.{" "}
        <span className="underline font-medium cursor-pointer whitespace-nowrap">
          Sign Up Now
        </span>
      </p>

      {/* Close button */}
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}