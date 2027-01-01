"use client";

import { AppShell } from "@/components/ui";
import { useApiClient } from "@/lib/api-client";
import type { Role } from "@/lib/nav";
import type { ReactNode } from "react";

export default function AuthenticatedShell({ role, children }: { role: Role; children: ReactNode }) {
  const { logout } = useApiClient();
  return <AppShell role={role} onLogout={() => { void logout(); }}>{children}</AppShell>;
}
