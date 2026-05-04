"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, BadgeCheck } from "lucide-react";
import StarRating from "../shared/StarRating";

const testimonials = [
  {
    name: "Sarah M.",
    rating: 5,
    text: '"I am blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I\'ve bought has exceeded my expectations."',
    verified: true,
  },
  {
    name: "Alex K.",
    rating: 5,
    text: '"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions."',
    verified: true,
  },
  {
    name: "James L.",
    rating: 5,
    text: '"As someone who is always on the lookout for unique fashion pieces, I\'m thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends."',
    verified: true,
  },
];

export default function HappyCustomers() {
  const [offset, setOffset] = useState(0);

  return (
    <div className="mx-auto px-4 lg:px-16 py-10 md:py-16">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 md:mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-[36px] font-black leading-tight text-gray-900 max-w-[70%] sm:max-w-none">
          OUR HAPPY CUSTOMERS
        </h2>
        <div className="flex items-center gap-3 flex-shrink-0">
          <button
            onClick={() => setOffset(Math.max(0, offset - 1))}
            disabled={offset === 0}
            className="hover:opacity-70 transition-opacity disabled:opacity-30"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setOffset(Math.min(testimonials.length - 1, offset + 1))}
            disabled={offset === testimonials.length - 1}
            className="hover:opacity-70 transition-opacity disabled:opacity-30"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile: single card slider */}
      <div className="md:hidden overflow-hidden">
        <div
          className="flex transition-transform duration-300 ease-in-out"
          style={{ transform: `translateX(-${offset * 100}%)` }}
        >
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="min-w-full border border-border rounded-[20px] p-5"
            >
              <StarRating rating={item.rating} showText={false} />
              <div className="flex items-center gap-1.5 mt-3 mb-2">
                <span className="font-bold text-base">{item.name}</span>
                {item.verified && (
                  <BadgeCheck className="w-5 h-5 text-green-500 fill-green-500" />
                )}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Dot indicators */}
        <div className="flex justify-center gap-2 mt-4">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setOffset(i)}
              className={`h-2 rounded-full transition-all ${
                i === offset ? "w-6 bg-black" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop: 3 col grid — unchanged */}
      <div className="hidden md:grid md:grid-cols-3 gap-5">
        {testimonials.map((item) => (
          <div
            key={item.name}
            className="border border-border rounded-[20px] p-6 md:p-8"
          >
            <StarRating rating={item.rating} showText={false} />
            <div className="flex items-center gap-1.5 mt-3 mb-2">
              <span className="font-bold text-lg">{item.name}</span>
              {item.verified && (
                <BadgeCheck className="w-5 h-5 text-green-500 fill-green-500" />
              )}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}