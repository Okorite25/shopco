const brands = ["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"];

export default function BrandsPage() {
  return (
    <div className="min-h-screen bg-white px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-10">OUR BRANDS</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {brands.map((brand) => (
          <div
            key={brand}
            className="bg-black text-white rounded-2xl flex items-center justify-center py-10 px-4"
          >
            <span
              className="text-xl md:text-2xl font-bold tracking-wide text-center"
              style={{
                fontFamily:
                  brand === "ZARA" || brand === "Calvin Klein"
                    ? "serif"
                    : "'Satoshi', sans-serif",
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
          </div>
        ))}
      </div>
    </div>
  );
}