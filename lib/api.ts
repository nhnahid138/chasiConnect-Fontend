import "server-only";

import { cookies } from "next/headers";
import { ACCESS_TOKEN_COOKIE } from "@/lib/auth-cookie";
import { ApiError, getApiErrorMessage, type ApiEnvelope } from "@/lib/api-types";

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "https://cashiapi.thepixtech.com/api").replace(/\/+$/, "");

export function backendUrl(path: string) {
  const normalizedPath = path.replace(/^\/+/, "");
  if (normalizedPath === "api" || normalizedPath.startsWith("api/")) {
    throw new Error("API paths must be relative to NEXT_PUBLIC_API_URL; do not add /api again.");
  }
  return `${API_BASE_URL}/${normalizedPath}`;
}

export async function apiFetch(path: string, init: RequestInit = {}) {
  const token = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value;
  if (!token) throw new ApiError("Authentication required.", 401);

  const headers = new Headers(init.headers);
  headers.set("Accept", headers.get("Accept") || "application/json");
  headers.set("Authorization", `Bearer ${token}`);

  return fetch(backendUrl(path), {
    ...init,
    headers,
    cache: "no-store",
  });
}

async function parseResponse(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<ApiEnvelope<T>> {
  const response = await apiFetch(path, init);
  const payload = await parseResponse(response);
  if (!response.ok) {
    throw new ApiError(getApiErrorMessage(payload, `API request failed (${response.status}).`), response.status, payload);
  }
  return payload as ApiEnvelope<T>;
}

export async function apiData<T>(path: string, init: RequestInit = {}): Promise<T> {
  return (await apiRequest<T>(path, init)).data;
}
