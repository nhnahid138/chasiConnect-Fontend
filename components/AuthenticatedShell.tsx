"use client";

import { AppShell } from "@/components/ui";
import { useApiClient } from "@/lib/api-client";
import type { Role } from "@/lib/nav";
import { Suspense, type ReactNode } from "react";

function AuthenticatedShellContent({ role, children }: { role: Role; children: ReactNode }) {
  const { logout } = useApiClient();
  return <AppShell role={role} onLogout={() => { void logout(); }}>{children}</AppShell>;
}

export default function AuthenticatedShell({ role, children }: { role: Role; children: ReactNode }) {
  return (
    <Suspense fallback={<>{children}</>}>
      <AuthenticatedShellContent role={role}>{children}</AuthenticatedShellContent>
    </Suspense>
  );
}
