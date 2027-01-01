"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { ApiError, getApiErrorMessage, type ApiEnvelope } from "@/lib/api-types";

export async function apiClientRequest<T>(path: string, init: RequestInit = {}, onUnauthorized?: () => void): Promise<ApiEnvelope<T>> {
  const normalizedPath = path.replace(/^\/+/, "");
  const headers = new Headers(init.headers);
  if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`/api/backend/${normalizedPath}`, {
    ...init,
    headers,
    cache: "no-store",
    credentials: "same-origin",
  });
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (response.status === 401) {
    onUnauthorized?.();
    throw new ApiError("Your session has expired. Please log in again.", 401, payload);
  }
  if (!response.ok) {
    throw new ApiError(getApiErrorMessage(payload, `API request failed (${response.status}).`), response.status, payload);
  }
  return payload as ApiEnvelope<T>;
}

export function useApiClient() {
  const router = useRouter();
  const request = useCallback(
    <T,>(path: string, init: RequestInit = {}) => apiClientRequest<T>(path, init, () => router.replace("/login")),
    [router],
  );
  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin", cache: "no-store" });
    router.replace("/login");
  }, [router]);
  return { request, logout };
}
