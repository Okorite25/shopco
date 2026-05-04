"use client";
import { useState } from "react";
import { Breadcrumbs } from "@/components/productdetails/Breadcrumbs";
import { Stars } from "@/components/productdetails/Stars";
import {
  Check,
  Minus,
  Plus,
  SlidersHorizontal,
  MoreHorizontal,
  ChevronDown,
  BadgeCheck,
} from "lucide-react";
import { useCart } from "@/app/context/CartContext";

interface Color {
  name: string;
  hex: string;
}

interface Review {
  name: string;
  rating: number;
  date: string;
  text: string;
}

interface YouMightAlsoLikeItem {
  img: string;
  name: string;
  price: number;
  old?: number;
  disc?: number;
  rating: number;
}

interface ProductDetailProps {
  product: {
    slug: string,
    id: string;
    name: string;
    image: string;
    images?: string[];
    description?: string;
    rating?: number;
    price: number;
    oldPrice?: number;
    discount?: number;
  };
}

const sizes: string[] = ["Small", "Medium", "Large", "X-Large"];

const colors: Color[] = [
  { name: "Olive", hex: "#4F4631" },
  { name: "Forest", hex: "#314F4A" },
  { name: "Navy", hex: "#31344F" },
];

const reviews: Review[] = [
  {
    name: "Samantha D.",
    rating: 4.5,
    date: "August 14, 2023",
    text: "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt.",
  },
  {
    name: "Alex M.",
    rating: 4,
    date: "August 15, 2023",
    text: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.",
  },
  {
    name: "Ethan R.",
    rating: 3.5,
    date: "August 16, 2023",
    text: "This t-shirt is a must-have for anyone who appreciates good design. The minimalist yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt.",
  },
  {
    name: "Olivia P.",
    rating: 4,
    date: "August 17, 2023",
    text: "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out.",
  },
  {
    name: "Liam K.",
    rating: 4,
    date: "August 18, 2023",
    text: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.",
  },
  {
    name: "Ava H.",
    rating: 4.5,
    date: "August 19, 2023",
    text: "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.",
  },
];

const youMightAlsoLike: YouMightAlsoLikeItem[] = [
  { img: "/images/PoloWithContrastTrim.png", name: "Polo with Contrast Trims", price: 212, old: 242, disc: 20, rating: 4 },
  { img: "/images/GradientGraphicsTShirt.png", name: "Gradient Graphic T-shirt", price: 145, rating: 3.5 },
  { img: "/images/PoloWithTippingDetails.png", name: "Polo with Tipping Details", price: 180, rating: 4.5 },
  { img: "/images/BlackStripedTShirt.png", name: "Black Striped T-shirt", price: 120, old: 150, disc: 30, rating: 5 },
];

type Tab = "details" | "reviews" | "faqs";

const ProductDetail = ({ product }: ProductDetailProps) => {
  const [activeImg, setActiveImg] = useState<number>(0);
  const [color, setColor] = useState<number>(0);
  const [size, setSize] = useState<number>(2);
  const [qty, setQty] = useState<number>(1);
  const [tab, setTab] = useState<Tab>("reviews");
  const { addItem } = useCart();

  const images: string[] =
    product.images && product.images.length > 0
      ? product.images
      : [product.image, "/images/thumbnail2.png", "/images/thumbnail3.png"];
  const displayRating = product.rating ?? 4.5;

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Shop", to: "/category" },
            { label: product.name },
          ]}
        />

        <section className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Gallery */}
          <div className="flex gap-4">
            <div className="flex flex-col gap-4">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`h-24 w-24 overflow-hidden rounded-2xl bg-secondary md:h-28 md:w-28 ${
                    activeImg === i ? "ring-2 ring-foreground" : ""
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-1 overflow-hidden rounded-3xl bg-secondary">
              <img
                src={images[activeImg]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Info */}
          <div>
            <h1 className="font-display text-3xl leading-tight md:text-4xl uppercase">
              {product.name}
            </h1>
            <div className="mt-3 flex items-center gap-3">
              <Stars rating={displayRating} size={20} />
              <span className="text-sm">
                {displayRating}/<span className="opacity-60">5</span>
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-3xl font-bold">${product.price}</span>
              {product.oldPrice && (
                <span className="text-3xl font-bold text-foreground/40 line-through">
                  ${product.oldPrice}
                </span>
              )}
              {product.discount && (
                <span className="rounded-full bg-red-100 px-3 py-1.5 text-sm font-medium text-red-500">
                  -{product.discount}%
                </span>
              )}
            </div>
            <p className="mt-5 text-sm text-foreground/60">
              {product.description ||
                "This product is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style."}
            </p>

            <hr className="my-5 border-border" />

            <div>
              <p className="text-sm text-foreground/60">Select Colors</p>
              <div className="mt-3 flex gap-3">
                {colors.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(i)}
                    className="flex h-9 w-9 items-center justify-center rounded-full"
                    style={{ backgroundColor: c.hex }}
                    aria-label={c.name}
                  >
                    {color === i && <Check size={16} className="text-white" />}
                  </button>
                ))}
              </div>
            </div>

            <hr className="my-5 border-border" />

            <div>
              <p className="text-sm text-foreground/60">Choose Size</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {sizes.map((s, i) => (
                  <button
                    key={s}
                    onClick={() => setSize(i)}
                    className={`rounded-full px-5 py-3 text-sm transition ${
                      size === i
                        ? "bg-foreground text-background"
                        : "bg-secondary text-foreground/60 hover:text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <hr className="my-5 border-border" />

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-4 rounded-full bg-secondary px-5 py-3">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease"
                >
                  <Minus size={16} />
                </button>
                <span className="min-w-[1ch] text-center text-sm font-medium">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} aria-label="Increase">
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={() =>
                  addItem({
                    slug: product.slug,
                    id: product.id,
                    name: product.name,
                    size: sizes[size],
                    color: colors[color].name,
                    price: product.price,
                    image: images[0] ?? product.image,
                    qty: qty,
                  })
                }
                className="flex-1 rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background transition hover:opacity-90"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </section>

        {/* Tabs */}
        <section className="mt-12">
          <div className="flex border-b border-border text-sm">
            {(
              [
                ["details", "Product Details"],
                ["reviews", "Rating & Reviews"],
                ["faqs", "FAQs"],
              ] as [Tab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex-1 px-4 pb-4 text-center transition ${
                  tab === id
                    ? "border-b-2 border-foreground font-medium text-foreground"
                    : "text-foreground/60"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {tab === "reviews" && (
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-2xl">
                  All Reviews{" "}
                  <span className="text-sm font-normal text-foreground/60">(451)</span>
                </h2>
                <div className="flex items-center gap-2">
                  <button className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                    <SlidersHorizontal size={18} />
                  </button>
                  <button className="flex h-12 items-center gap-2 rounded-full bg-secondary px-5 text-sm">
                    Latest <ChevronDown size={16} />
                  </button>
                  <button className="flex h-12 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background">
                    Write a Review
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {reviews.map((r) => (
                  <article key={r.name} className="rounded-3xl border border-border p-6">
                    <div className="flex items-center justify-between">
                      <Stars rating={r.rating} size={18} />
                      <button aria-label="More">
                        <MoreHorizontal size={20} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center gap-1.5">
                      <h3 className="font-bold">{r.name}</h3>
                      <BadgeCheck size={18} className="fill-green-500 text-background" />
                    </div>
                    <p className="mt-2 text-sm text-foreground/60">"{r.text}"</p>
                    <p className="mt-4 text-sm text-foreground/60">Posted on {r.date}</p>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex justify-center">
                <button className="rounded-full border border-border px-10 py-3 text-sm font-medium hover:bg-secondary">
                  Load More Reviews
                </button>
              </div>
            </div>
          )}

          {tab === "details" && (
            <p className="mt-6 text-sm text-foreground/60">Product details coming soon.</p>
          )}
          {tab === "faqs" && (
            <p className="mt-6 text-sm text-foreground/60">FAQs coming soon.</p>
          )}
        </section>

        {/* You might also like */}
        <section className="mt-16 mb-16">
          <h2 className="text-center font-display text-3xl md:text-4xl">
            YOU MIGHT ALSO LIKE
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {youMightAlsoLike.map((item, i) => (
              <a key={i} href="#" className="block">
                <div className="aspect-square overflow-hidden rounded-3xl bg-secondary">
                  <img
                    src={item.img}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mt-3 font-bold">{item.name}</h3>
                <div className="mt-1 flex items-center gap-2">
                  <Stars rating={item.rating} size={14} />
                  <span className="text-xs">
                    {item.rating}/<span className="opacity-60">5</span>
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xl font-bold">${item.price}</span>
                  {item.old && (
                    <span className="text-xl font-bold text-foreground/40 line-through">
                      ${item.old}
                    </span>
                  )}
                  {item.disc && (
                    <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-500">
                      -{item.disc}%
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProductDetail;