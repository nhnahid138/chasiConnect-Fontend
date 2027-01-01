"use client"

import AuthenticatedShell from "@/components/AuthenticatedShell"
import { ErrorState, PageHeader } from "@/components/ui"

export default function Error({ reset }: { reset: () => void }) {
    return (
        <AuthenticatedShell role="landowner">
            <PageHeader title="Create your landowner profile" subtitle="The profile page could not be loaded." />
            <ErrorState message="Something went wrong while opening the profile form." onRetry={reset} />
        </AuthenticatedShell>
    )
}