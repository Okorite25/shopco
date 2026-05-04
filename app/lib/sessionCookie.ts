import { cookies } from "next/headers";

const ACCESS_COOKIE = "shopco_access_token";
const REFRESH_COOKIE = "shopco_refresh_token";

const baseCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export const readAccessTokenFromCookie = async (): Promise<string | undefined> => {
  const store = await cookies();
  return store.get(ACCESS_COOKIE)?.value;
};

export const readRefreshTokenFromCookie = async (): Promise<string | undefined> => {
  const store = await cookies();
  return store.get(REFRESH_COOKIE)?.value;
};

export const setSessionCookies = async (
  accessToken: string,
  refreshToken?: string
): Promise<void> => {
  const store = await cookies();

  store.set(ACCESS_COOKIE, accessToken, {
    ...baseCookieOptions,
    maxAge: 60 * 60,
  });

  if (refreshToken) {
    store.set(REFRESH_COOKIE, refreshToken, {
      ...baseCookieOptions,
      maxAge: 60 * 60 * 24 * 14,
    });
  }
};

export const clearSessionCookies = async (): Promise<void> => {
  const store = await cookies();
  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
};
