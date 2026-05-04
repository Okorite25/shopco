import router from "next/dist/shared/lib/router/router";

export type Product = {
  id: string;
  name: string;
  image: string;
  rating: number;
  price: number;
  oldPrice?: number;
  discount?: number;
};

export const products: Product[] = [
  { id: "p1", name: "Gradient Graphic T-shirt", image: "/images/GradientGraphicsTshirt.png", rating: 3.5, price: 145 },
  { id: "p2", name: "Polo with Tipping Details", image: "/images/PoloWithTippingDetails.png", rating: 4.5, price: 180 },
  { id: "p3", name: "Black Striped T-shirt", image: "/images/BlackStripedTshirt.png", rating: 5, price: 120, oldPrice: 150, discount: 30 },
  { id: "p4", name: "Skinny Fit Jeans", image: "/images/BlueJeans.png", rating: 3.5, price: 240, oldPrice: 260, discount: 20 },
  { id: "p5", name: "Checkered Shirt", image: "/images/CheckeredShirt.png", rating: 4.5, price: 180 },
  { id: "p6", name: "Sleeve Striped T-shirt", image: "/images/SleeveStripeTshirt.png", rating: 4.5, price: 130, oldPrice: 160, discount: 30 },
  { id: "p7", name: "Vertical Striped Shirt", image: "/images/VerticalStripeShirt.png", rating: 5, price: 212, oldPrice: 232, discount: 20 },
  { id: "p8", name: "Courage Graphic T-shirt", image: "/images/CourageGraphicsTshirt.png", rating: 4, price: 145 },
  { id: "p9", name: "Loose Fit Bermuda Shorts", image: "/images/LooseFitBermudaShorts.png", rating: 3, price: 80 },
  { id: "p10", name: "Polo with Contrast Trims", image: "/images/PoloWithContrastTrim.png", rating: 4, price: 212, oldPrice: 242, discount: 20 },
];

              