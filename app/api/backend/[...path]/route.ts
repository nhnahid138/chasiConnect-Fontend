import { NextRequest, NextResponse } from "next/server";
import { apiFetch } from "@/lib/api";
import { ApiError } from "@/lib/api-types";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth-cookie";

type Context = { params: Promise<{ path: string[] }> };

async function proxyToBackend(request: NextRequest, context: Context) {
  const { path } = await context.params;
  if (path.some((segment) => segment === "." || segment === "..")) {
    return NextResponse.json({ success: false, message: "Invalid API path." }, { status: 400 });
  }

  const endpoint = `${path.map(encodeURIComponent).join("/")}${request.nextUrl.search}`;
  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  const accept = request.headers.get("accept");
  if (contentType) headers.set("Content-Type", contentType);
  if (accept) headers.set("Accept", accept);

  try {
    const hasBody = request.method !== "GET" && request.method !== "HEAD";
    const upstream = await apiFetch(endpoint, {
      method: request.method,
      headers,
      body: hasBody ? await request.arrayBuffer() : undefined,
    });
    const responseHeaders = new Headers();
    const upstreamContentType = upstream.headers.get("content-type");
    const disposition = upstream.headers.get("content-disposition");
    if (upstreamContentType) responseHeaders.set("Content-Type", upstreamContentType);
    if (disposition) responseHeaders.set("Content-Disposition", disposition);
    responseHeaders.set("Cache-Control", "no-store");

    const response = new NextResponse(upstream.body, {
      // Fetch bodies are null for 204/304 responses, and those statuses reject a body.
      status: upstream.status,
      headers: responseHeaders,
    });
    if (upstream.status === 401) response.cookies.delete(ACCESS_TOKEN_COOKIE);
    return response;
  } catch (error) {
    if (error instanceof ApiError) {
      const response = NextResponse.json({ success: false, statusCode: error.status, message: error.message }, { status: error.status });
      if (error.status === 401) response.cookies.delete(ACCESS_TOKEN_COOKIE);
      return response;
    }
    return NextResponse.json({ success: false, message: "Unable to reach the API service." }, { status: 502 });
  }
}

export const GET = proxyToBackend;
export const POST = proxyToBackend;
export const PATCH = proxyToBackend;
export const PUT = proxyToBackend;
export const DELETE = proxyToBackend;
