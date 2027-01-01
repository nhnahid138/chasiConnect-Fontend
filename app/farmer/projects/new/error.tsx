"use client";

import AuthenticatedShell from "@/components/AuthenticatedShell";
import { ErrorState, PageHeader } from "@/components/ui";

export default function NewFarmerProjectError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Create a farming project" subtitle="The project form could not be loaded." />
      <ErrorState message="Something went wrong while opening the project form." onRetry={reset} />
    </AuthenticatedShell>
  );
}
