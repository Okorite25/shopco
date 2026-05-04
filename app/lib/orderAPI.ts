import axios from "axios";
import type { CartItem } from "@/app/context/CartContext";

export type ShippingInfo = {
  fullName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

export type PaymentInfo = {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
};

export type CreateOrderPayload = {
  items: CartItem[];
  shipping: ShippingInfo;
  payment: PaymentInfo;
};

export type CreateOrderResponse = {
  orderNumber: string;
  trackingNumber: string;
  status: "pending" | "paid";
  message: string;
};

export const createOrder = async (
  payload: CreateOrderPayload
): Promise<CreateOrderResponse> => {
  const res = await axios.post("/api/orders", payload);
  return res.data;
};
