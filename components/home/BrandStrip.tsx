import Link from "next/link";

const brands = ["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"];

export default function BrandStrip() {
  return (
    <div className="bg-black py-6 md:py-8 text-white mt-[10px]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-16 flex flex-wrap items-center justify-center md:justify-between gap-y-4 gap-x-6">
        {brands.map((brand) => (
          <Link href="/brandstrip" key={brand}>
            <span
              className="text-primary-foreground text-base sm:text-xl md:text-3xl lg:text-4xl font-bold tracking-wide whitespace-nowrap cursor-pointer hover:opacity-70 transition"
              style={{
                fontFamily:
                  brand === "ZARA"
                    ? "serif"
                    : brand === "Calvin Klein"
                    ? "serif"
                    : "'Satoshi', sans-serif",
                fontWeight: 700,
                fontStyle: "normal",
                letterSpacing:
                  brand === "PRADA"
                    ? "6px"
                    : brand === "GUCCI"
                    ? "3px"
                    : "1px",
              }}
            >
              {brand}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}