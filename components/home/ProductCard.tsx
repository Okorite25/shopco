import React from "react";
import Link from "next/link";

interface ProductProps {
  slug: string,
  id: string | number;
  image: string;
  name: string;
  price: number;
  rating?: number;
  discount?: number;
}


export default function ProductCard({
  slug,
  id,
  image,
  name,
  price,
  rating,
  discount,
}: ProductProps) {
  const discountedPrice = discount
    ? price - (price * discount) / 100
    : null;
console.log(image);

  return (
    <Link href={`/product/${slug}`} className="w-full block cursor-pointer">
      {/* Image */}
      <div className="rounded-[50%] p-3 sm:p-5">
        <img
          src={image}
          alt={name}
          className="w-full h-[160px] sm:h-[200px] object-contain"
        />
      </div>

      {/* Name */}
      <h3 className="ml-10 mt-3 text-xs sm:text-sm font-medium text-black leading-snug">
        {name}
      </h3>

      {/* Rating */}
       {rating && (
      <div className="flex items-center gap-1 mt-1 text-yellow-500 text-xs ml-10">
        {"★".repeat(Math.floor(rating))}
        {"☆".repeat(5 - Math.floor(rating))}
        <span className="text-gray-500 text-[10px] ml-1">
          {rating.toFixed(1)}/5
        </span>
      </div>
       )}

      {/* Price */}
      <div className="flex items-center gap-2 mt-2 flex-wrap ml-10">
        {discountedPrice ? (
          <>
            <p className="font-bold text-black text-sm sm:text-base">
              ${discountedPrice.toFixed(0)}
            </p>
            <p className="line-through text-gray-400 text-xs sm:text-sm">
              ${price.toFixed(0)}
            </p>
            <span className="bg-red-100 text-red-500 text-[10px] px-2 py-[2px] rounded-full font-semibold">
              -{discount}%
            </span>
          </>
        ) : (
          <p className="font-bold text-black text-sm sm:text-base">
            ${price.toFixed(0)}
          </p>
        )}
      </div>
    </Link>
  );
}