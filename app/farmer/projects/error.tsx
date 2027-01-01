"use client";

import AuthenticatedShell from "@/components/AuthenticatedShell";
import { ErrorState, PageHeader } from "@/components/ui";

export default function FarmerProjectsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="My projects" subtitle="The project list could not be loaded." />
      <ErrorState message="Something went wrong while opening your projects." onRetry={reset} />
    </AuthenticatedShell>
  );
}
