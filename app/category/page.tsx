"use client";
import { useEffect, useMemo, useState } from "react";
import React from "react";
import { Breadcrumbs } from "@/components/productdetails/Breadcrumbs";
import ProductCard from "@/components/home/ProductCard";
import { Slider } from "@/components/ui/slider";
import {
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ChevronLeft,
  SlidersHorizontal,
  Check,
  X,
} from "lucide-react";
import { fetchcategories, fetchcategoriesproduct } from "../lib/authAPI";
import { useQuery } from "@tanstack/react-query";
import { CategoriesPayload, CategoryProductPayload } from "../lib/authTypes";

const dressStyles: string[] = ["Casual", "Formal", "Party", "Gym"];
const sizes: string[] = [
  "XX-Small", "X-Small", "Small", "Medium", "Large",
  "X-Large", "XX-Large", "3X-Large", "4X-Large",
];
const palette: string[] = [
  "#22c55e", "#ef4444", "#eab308", "#f97316", "#06b6d4",
  "#3b82f6", "#a855f7", "#ec4899", "#ffffff", "#000000",
];

interface SectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const Section = ({ title, children, defaultOpen = true }: SectionProps) => {
  const [open, setOpen] = useState<boolean>(defaultOpen);
  return (
    <div className="border-t border-border py-5">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between"
      >
        <span className="font-bold">{title}</span>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  );
};

const Category = () => {
  const [price, setPrice] = useState<number[]>([50, 200]);
  const [size, setSize] = useState<string>("Large");
  const [color, setColor] = useState<string>("#3b82f6");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false); // 👈 controls mobile filter drawer

  const { data: caty = [], isLoading, error } = useQuery<CategoriesPayload[]>({
    queryKey: ["categories"],
    queryFn: fetchcategories,
  });

  if (error) {
    const err = error as any;
    console.error(err?.response?.data?.message || "Failed to load categories");
  }

  const { data: dats = [], isLoading: isProductsLoading, isFetching: isProductsFetching } = useQuery<CategoryProductPayload[]>({
    queryKey: ["categories", selectedId],
    queryFn: () => fetchcategoriesproduct(selectedId!),
    enabled: !!selectedId,
  });

  useEffect(() => {
    if (!selectedId && caty.length > 0) {
      setSelectedId(caty[0].id);
    }
  }, [caty, selectedId]);

  const selectedCategoryName = useMemo(() => {
    if (!selectedId) return "Casual";
    return caty.find((c) => c.id === selectedId)?.name ?? "Casual";
  }, [caty, selectedId]);

  const showProductsSkeleton = !selectedId || isProductsLoading || isProductsFetching;


  const FilterContent = () => (
    <>
      <div className="border-t border-border py-4">
        <ul className="space-y-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <li key={`category-skeleton-${idx}`}>
                  <div className="h-5 w-full animate-pulse rounded bg-secondary" />
                </li>
              ))
            : caty.map((data: CategoriesPayload) => (
                <li key={data.id}>
                  <button
                    onClick={() => {
                      setSelectedId(data.id);
                      setDrawerOpen(false); 
                    }}
                    className={`flex w-full items-center justify-between hover:text-foreground ${
                      selectedId === data.id
                        ? "font-medium text-foreground"
                        : "text-foreground/60"
                    }`}
                  >
                    {data.name} <ChevronRight size={16} />
                  </button>
                </li>
              ))}
        </ul>
      </div>

      <Section title="Price">
        <Slider
          value={price}
          onValueChange={(val: number[]) => setPrice(val)}
          min={0}
          max={500}
          step={1}
        />
        <div className="mt-3 flex justify-between text-sm">
          <span>${price[0]}</span>
          <span>${price[1]}</span>
        </div>
      </Section>

      <Section title="Colors">
        <div className="grid grid-cols-5 gap-3">
          {palette.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              aria-label={c}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border"
              style={{ backgroundColor: c }}
            >
              {color === c && (
                <Check
                  size={14}
                  className={c === "#ffffff" ? "text-black" : "text-white"}
                />
              )}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Size">
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`rounded-full px-4 py-2 text-xs ${
                size === s
                  ? "bg-foreground text-background"
                  : "bg-secondary text-foreground/60"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </Section>

      <Section title="Dress Style">
        <ul className="space-y-3">
          {dressStyles.map((s) => (
            <li key={s}>
              <button className="flex w-full items-center justify-between text-foreground/60 hover:text-foreground">
                {s} <ChevronRight size={16} />
              </button>
            </li>
          ))}
        </ul>
      </Section>

      <button
        onClick={() => setDrawerOpen(false)}
        className="mt-2 w-full rounded-full bg-foreground py-3.5 text-sm font-medium text-background hover:opacity-90"
      >
        Apply Filter
      </button>
    </>
  );

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <Breadcrumbs
          items={[{ label: "Home", to: "/" }, { label: selectedCategoryName }]}
        />

        
        <div className="mt-4 flex items-center justify-between md:hidden">
          <h1 className="font-display text-2xl">{selectedCategoryName}</h1>
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>
        </div>

  
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex md:hidden">
            {/* dark background behind drawer */}
            <div
              className="flex-1 bg-black/40"
              onClick={() => setDrawerOpen(false)}
            />
            {/* drawer panel slides in from left */}
            <div className="absolute left-0 top-0 h-full w-4/5 max-w-sm overflow-y-auto bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between pb-2">
                <h2 className="font-bold text-lg">Filters</h2>
                <button onClick={() => setDrawerOpen(false)}>
                  <X size={20} />
                </button>
              </div>
              <FilterContent />
            </div>
          </div>
        )}

        <div className="mt-6 grid gap-6 md:grid-cols-[295px_1fr]">

       
          <aside className="hidden md:block h-fit rounded-3xl border border-border p-5">
            <div className="flex items-center justify-between pb-2">
              <h2 className="font-bold text-lg">Filters</h2>
              <SlidersHorizontal size={18} className="opacity-50" />
            </div>
            <FilterContent />
          </aside>

          {/* Product grid */}
          <div>
            <div className="hidden md:flex flex-wrap items-center justify-between gap-3">
              <h1 className="font-display text-3xl">{selectedCategoryName}</h1>
              <p className="text-sm text-foreground/60">
                Showing {Math.min(dats.length, 9)} of {dats.length} Products{" "}
                <span className="ml-2 text-foreground">
                  Sort by:{" "}
                  <button className="font-medium">
                    Most Popular <ChevronDown size={14} className="inline" />
                  </button>
                </span>
              </p>
            </div>

            
            <p className="mt-2 text-sm text-foreground/60 md:hidden">
              Showing {Math.min(dats.length, 9)} of {dats.length} Products
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
              {showProductsSkeleton
                ? Array.from({ length: 9 }).map((_, idx) => (
                    <div key={`product-skeleton-${idx}`} className="w-full animate-pulse">
                      <div className="h-[180px] rounded-2xl bg-secondary" />
                      <div className="mt-3 h-4 w-3/4 rounded bg-secondary" />
                      <div className="mt-2 h-3 w-1/2 rounded bg-secondary" />
                      <div className="mt-2 h-4 w-1/3 rounded bg-secondary" />
                    </div>
                  ))
                : dats.slice(0, 9).map((p: CategoryProductPayload) => (
                    <ProductCard
                      key={p.id}
                      id={p.id}
                      image={p.images?.[0] ?? ""}
                      name={p.name}
                      price={p.price}
                      rating={p.rating}
                      discount={p.discount}
                      slug={p.slug ?? String(p.id)}
                    />
                  ))}
            </div>

            <div className="mt-10 flex items-center justify-between border-t border-border pt-5">
              <button className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm">
                <ChevronLeft size={16} /> Previous
              </button>
              <div className="flex items-center gap-1 text-sm">
                {["1", "2", "3", "...", "8", "9", "10"].map((p, i) => (
                  <button
                    key={i}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                      p === "1"
                        ? "bg-secondary font-medium"
                        : "text-foreground/60 hover:bg-secondary"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm">
                Next <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Category;