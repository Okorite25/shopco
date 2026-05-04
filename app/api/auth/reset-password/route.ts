import { NextResponse } from "next/server";

const API_BASE = "https://api.escuelajs.co/api/v1";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const upstream = await fetch(`${API_BASE}/auth/recovery`, {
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
        { message: data?.message || "Could not send reset link" },
        { status: upstream.status }
      );
    }

    return NextResponse.json({
      message: data?.message || "Reset link sent",
    });
  } catch {
    return NextResponse.json({ message: "Unexpected reset error" }, { status: 500 });
  }
}
