import { NextResponse } from "next/server";
import { setSessionCookies } from "@/app/lib/sessionCookie";

const API_BASE = "https://api.escuelajs.co/api/v1";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const upstream = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await upstream.json();

    if (!upstream.ok) {
      return NextResponse.json(
        { message: data?.message || "Login failed" },
        { status: upstream.status }
      );
    }

    const accessToken = data?.access_token || data?.token;
    const refreshToken = data?.refresh_token;

    if (!accessToken) {
      return NextResponse.json(
        { message: "Login succeeded but token missing" },
        { status: 500 }
      );
    }

    await setSessionCookies(accessToken, refreshToken);

    return NextResponse.json({
      message: "Login successful",
      user: data?.user ?? null,
    });
  } catch {
    return NextResponse.json({ message: "Unexpected login error" }, { status: 500 });
  }
}
