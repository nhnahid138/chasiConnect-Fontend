"use client";

import AuthenticatedShell from "@/components/AuthenticatedShell";
import { ErrorState, PageHeader } from "@/components/ui";

export default function EditFarmerProjectError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Edit project" subtitle="Project details could not be loaded." />
      <ErrorState message="Something went wrong while opening the project editor." onRetry={reset} />
    </AuthenticatedShell>
  );
}
