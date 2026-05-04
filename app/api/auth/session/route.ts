import { NextResponse } from "next/server";
import { readAccessTokenFromCookie } from "@/app/lib/sessionCookie";

export async function GET() {
  const token = await readAccessTokenFromCookie();
  return NextResponse.json({ authenticated: Boolean(token) });
}
