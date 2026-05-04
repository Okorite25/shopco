import { notFound } from "next/navigation";
import ProductDetail from "@/components/productdetails/ProductDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  console.log(slug);
  

  const response = await fetch(`https://api.escuelajs.co/api/v1/products/slug/${slug}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    return notFound();
  }

  const apiProduct = await response.json();
  const product = {
    slug: apiProduct.slug,
    id: apiProduct.id,
    name: apiProduct.title,
    image: apiProduct.images?.[0] ?? "",
    images: apiProduct.images ?? [],
    description: apiProduct.description ?? "",
    price: apiProduct.price,
    rating: 4.5,
  };

  return <ProductDetail product={product} />;
}