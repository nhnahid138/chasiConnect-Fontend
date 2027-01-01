"use client";

import AuthenticatedShell from "@/components/AuthenticatedShell";
import { ErrorState, PageHeader } from "@/components/ui";

export default function FarmerProfileError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Farmer profile" subtitle="The profile page could not be loaded." />
      <ErrorState message="Something went wrong while opening your profile." onRetry={reset} />
    </AuthenticatedShell>
  );
}
