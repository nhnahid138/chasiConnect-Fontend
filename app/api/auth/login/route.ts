import { NextResponse } from "next/server";
import { API_BASE_URL } from "@/lib/api";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth-cookie";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const upstream = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const payload = await upstream.json();
    if (!upstream.ok) return NextResponse.json(payload, { status: upstream.status });

    const token = payload?.data?.access_token;
    if (typeof token !== "string") {
      return NextResponse.json({ success: false, message: "The login response did not include an access token." }, { status: 502 });
    }

    const safeData = { ...(payload.data as Record<string, unknown>) };
    delete safeData.access_token;
    const response = NextResponse.json({ ...payload, data: safeData });
    response.cookies.set(ACCESS_TOKEN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
    return response;
  } catch {
    return NextResponse.json({ success: false, message: "Unable to reach the authentication service." }, { status: 502 });
  }
}
