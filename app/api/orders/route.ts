import { NextResponse } from "next/server";

const randomDigits = (length: number): string => {
  return Array.from({ length }, () => Math.floor(Math.random() * 10)).join("");
};

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const items = body?.items;
    const shipping = body?.shipping;

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ message: "Your cart is empty." }, { status: 400 });
    }

    if (!shipping?.fullName || !shipping?.email || !shipping?.address) {
      return NextResponse.json(
        { message: "Shipping details are incomplete." },
        { status: 400 }
      );
    }

    const orderNumber = `ORD-${Date.now().toString().slice(-8)}`;
    const trackingNumber = `TRK-${randomDigits(10)}`;

    return NextResponse.json({
      orderNumber,
      trackingNumber,
      status: "pending",
      message: "Order created successfully.",
    });
  } catch {
    return NextResponse.json(
      { message: "Could not place order. Please try again." },
      { status: 500 }
    );
  }
}
