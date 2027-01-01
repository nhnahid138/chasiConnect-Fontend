"use client";

import AuthenticatedShell from "@/components/AuthenticatedShell";
import { ErrorState, PageHeader } from "@/components/ui";

export default function FarmerProfileCreateError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Create your farmer profile" subtitle="The profile page could not be loaded." />
      <ErrorState message="Something went wrong while opening the profile form." onRetry={reset} />
    </AuthenticatedShell>
  );
}
