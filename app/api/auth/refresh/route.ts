import { NextResponse } from "next/server";
import {
  readRefreshTokenFromCookie,
  setSessionCookies,
  clearSessionCookies,
} from "@/app/lib/sessionCookie";

const API_BASE = "https://api.escuelajs.co/api/v1";

export async function POST() {
  const refreshToken = await readRefreshTokenFromCookie();

  if (!refreshToken) {
    await clearSessionCookies();
    return NextResponse.json({ message: "No refresh token" }, { status: 401 });
  }

  try {
    const upstream = await fetch(`${API_BASE}/auth/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });

    const data = await upstream.json();
    if (!upstream.ok) {
      await clearSessionCookies();
      return NextResponse.json(
        { message: data?.message || "Session refresh failed" },
        { status: upstream.status }
      );
    }

    const nextAccessToken = data?.access_token || data?.token;
    const nextRefreshToken = data?.refresh_token;
    if (!nextAccessToken) {
      await clearSessionCookies();
      return NextResponse.json({ message: "Refresh returned no token" }, { status: 500 });
    }

    await setSessionCookies(nextAccessToken, nextRefreshToken);
    return NextResponse.json({ message: "Session refreshed" });
  } catch {
    await clearSessionCookies();
    return NextResponse.json({ message: "Unexpected refresh error" }, { status: 500 });
  }
}
