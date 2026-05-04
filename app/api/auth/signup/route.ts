import { NextResponse } from "next/server";
import { setSessionCookies } from "@/app/lib/sessionCookie";

const API_BASE = "https://api.escuelajs.co/api/v1";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const signupResponse = await fetch(`${API_BASE}/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: body?.name,
        email: body?.email,
        password: body?.password,
        avatar: body?.avatar,
      }),
      cache: "no-store",
    });

    const signupData = await signupResponse.json();
    if (!signupResponse.ok) {
      return NextResponse.json(
        { message: signupData?.message || "Signup failed" },
        { status: signupResponse.status }
      );
    }

    const loginResponse = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: body?.email,
        password: body?.password,
      }),
      cache: "no-store",
    });

    const loginData = await loginResponse.json();
    if (!loginResponse.ok) {
      return NextResponse.json(
        { message: "Signup worked, but auto-login failed. Please log in manually." },
        { status: 200 }
      );
    }

    const accessToken = loginData?.access_token || loginData?.token;
    const refreshToken = loginData?.refresh_token;

    if (accessToken) {
      await setSessionCookies(accessToken, refreshToken);
    }

    return NextResponse.json({
      message: "Signup successful",
      user: signupData,
    });
  } catch {
    return NextResponse.json({ message: "Unexpected signup error" }, { status: 500 });
  }
}
