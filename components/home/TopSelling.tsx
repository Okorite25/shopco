"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "./ProductCard";
import { fetchProducts } from "@/app/lib/authAPI";
import { ProductListItemPayload } from "@/app/lib/authTypes";
import Link from "next/link";

export default function TopSelling() {
  const [showAll, setShowAll] = useState(false);
  const { data: products = [], isLoading } = useQuery<ProductListItemPayload[]>({
    queryKey: ["home-products", "top-selling"],
    queryFn: () => fetchProducts(8, 8),
  });

  const toCard = (product: ProductListItemPayload) => ({

    slug: product.slug,
    id: product.id,
    image: product.images[0],
    name: product.title,
    price: product.price,
    rating: product.rating,
    discount: product.discount,
  });

  return (
    <div className="bg-white px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-center">TOP SELLING</h2>

      {/* Mobile: shows 2 or 4 based on toggle */}
      <div className="grid grid-cols-2 gap-4 md:hidden">
        {isLoading
          ? Array.from({ length: showAll ? 4 : 2 }).map((_, idx) => (
              <div key={`top-selling-mobile-skeleton-${idx}`} className="animate-pulse">
                <div className="h-[160px] rounded-3xl bg-secondary" />
                <div className="mt-3 h-4 w-3/4 rounded bg-secondary" />
                <div className="mt-2 h-4 w-1/2 rounded bg-secondary" />
              </div>
            ))
          : (showAll ? products : products.slice(0, 2)).map((product) => {
              const card = toCard(product);
              return (
                <ProductCard
                  slug={card.slug}
                  key={card.id}
                  id={card.id}
                  image={card.image}
                  name={card.name}
                  price={card.price}
                  rating={card.rating}
                  discount={card.discount}
                />
              );
            })}
      </div>

      {/* Desktop: always shows all 4 */}
      <div className="hidden md:grid md:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <div key={`top-selling-desktop-skeleton-${idx}`} className="animate-pulse">
                <div className="h-[220px] rounded-3xl bg-secondary" />
                <div className="mt-3 h-4 w-3/4 rounded bg-secondary" />
                <div className="mt-2 h-4 w-1/2 rounded bg-secondary" />
              </div>
            ))
          : products.slice(0, 4).map((product) => {
              const card = toCard(product);
              return (
                <ProductCard
                  slug={card.slug}
                  key={card.id}
                  id={card.id}
                  image={card.image}
                  name={card.name}
                  price={card.price}
                  rating={card.rating}
                  discount={card.discount}
                />
              );
            })}
      </div>

      {/* View All button — mobile only */}
      <div className="flex justify-center mt-8 md:hidden">
        <button
          onClick={() => setShowAll(!showAll)}
          className="bg-white text-black py-2 px-10 border border-gray-300 rounded-full hover:bg-gray-100 transition-colors"
        >
          {showAll ? "View Less" : "View All"}
        </button>
      </div>

      {/* View All button — desktop only, links to page */}
      <div className="hidden md:flex justify-center mt-8">
        <Link href="/products">
          <button className="bg-white text-black py-2 px-10 border border-gray-300 rounded-full hover:bg-gray-100 transition-colors">
            View All
          </button>
        </Link>
      </div>
    </div>
  );
}