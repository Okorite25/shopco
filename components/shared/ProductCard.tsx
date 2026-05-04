import Link from "next/link";
import StarRating from "../../components/shared/StarRating";

type Product = {
  id: string | number;
  name: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.originalPrice! - product.price) /
          product.originalPrice!) *
          100
      )
    : 0;

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="bg-secondary rounded-[20px] aspect-square overflow-hidden mb-3">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <h3 className="font-bold text-sm md:text-base mb-1 font-satoshi">
        {product.name}
      </h3>

      <StarRating rating={product.rating} />

      <div className="flex items-center gap-2 mt-1">
        <span className="font-bold text-lg md:text-xl font-satoshi">
          ${product.price}
        </span>

        {hasDiscount && (
          <>
            <span className="text-muted-foreground line-through text-lg">
              ${product.originalPrice}
            </span>

            <span className="text-[10px] font-medium bg-red-100 text-red-500 rounded-full px-2 py-0.5">
              -{discountPercent}%
            </span>
          </>
        )}
      </div>
    </Link>
  );
}