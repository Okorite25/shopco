export interface User {
  id: string;
  email: string;
}

export interface AuthResponse {
  user?: User | null;
  message: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  avatar: string;
}

export interface ResetPasswordPayload {
  email: string;
}

export interface ResetPasswordResponse {
  message?: string;
}

export interface RefreshTokenPayload {
  refreshToken: string;
}

export interface RefreshTokenResponse {
  message: string;
}
export type CategoriesPayload = {
  slug: string,
  id: number;
  name: string;
};

export type CategoryProductPayload = {
  slug: string,
  id: number;
  name: string;
  images: string[];
  price: number;
  rating: number;
  discount?: number;
};

export type ProductListItemPayload = {
  slug: string,
  id: number;
  title: string;
  images: string;
  price: number;
  rating: number;
  discount?: number;
};
