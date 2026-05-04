import axios from "axios";
import apiClient from "./axios";
import {
  AuthResponse,
  CategoryProductPayload,
  CategoriesPayload,
  LoginPayload,
  ProductListItemPayload,
  RefreshTokenPayload,
  RefreshTokenResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
  SignupPayload,
} from "./authTypes";

export const login = async (
  data: LoginPayload
): Promise<AuthResponse> => {
  const res = await axios.post("/api/auth/login", data);
  return res.data;
};

export const signup = async (
  data: SignupPayload
): Promise<AuthResponse> => {
  const res = await axios.post("/api/auth/signup", data);
  return res.data;
};

export const fetchcategories = async (
): Promise<CategoriesPayload[]> => {
  const res = await apiClient.get("/categories");
  return res.data;
};
export const fetchcategoriesproduct = async (
   slug: number
): Promise<CategoryProductPayload[]> => {
  const res = await apiClient.get(`/products/${slug}/handmade-fresh-table`);
  return res.data;
};

export const fetchProducts = async (
  limit: number,
  offset = 0
): Promise<ProductListItemPayload[]> => {
  const res = await apiClient.get(`/products?offset=${offset}&limit=${limit}`);
  return res.data;
};

export const requestPasswordReset = async (
  data: ResetPasswordPayload
): Promise<ResetPasswordResponse> => {
  const res = await axios.post("/api/auth/reset-password", data);
  return res.data;
};

export const refreshAccessToken = async (
  data: RefreshTokenPayload
): Promise<RefreshTokenResponse> => {
  const res = await axios.post("/api/auth/refresh", {
    refreshToken: data.refreshToken,
  });
  return res.data;
};


