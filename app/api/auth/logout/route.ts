import { NextResponse } from "next/server";
import { clearSessionCookies } from "@/app/lib/sessionCookie";

export async function POST() {
  await clearSessionCookies();
  return NextResponse.json({ message: "Logged out" });
}
