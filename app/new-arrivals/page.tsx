import ProductCard from "@/components/home/ProductCard";

const products = [
  {
    id: "p1",
    slug: "black-t-shirt",
    image: "/images/BlackTShirt.png",
    name: "Black T-Shirt",
    price: 212,
    rating: 5,
    discount: 30,
  },
  {
    id: "p2",
    slug: "blue-jeans",
    image: "/images/BlueJeans.png",
    name: "Blue Jeans",
    price: 199,
    rating: 4,
  },
  {
    id: "p3",
    slug: "checkered-shirt",
    image: "/images/CheckeredShirt.png",
    name: "Checkered Shirt",
    price: 299,
    rating: 5,
  },
  {
    id: "p4",
    slug: "sleeveless-stripe-t-shirt",
    image: "/images/SleeveStripeTShirt.png",
    name: "Sleeveless Stripe T-Shirt",
    price: 249,
    rating: 4,
    discount: 20,
  },
];

export default function NewArrivalsPage() {
  return (
    <div className="bg-white px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-center">NEW ARRIVALS</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            image={product.image}
            name={product.name}
            price={product.price}
            rating={product.rating}
            discount={product.discount}
            slug={product.slug}
          />
        ))}
      </div>
    </div>
  );
}