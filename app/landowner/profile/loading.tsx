import AuthenticatedShell from "@/components/AuthenticatedShell"
import { Loading, PageHeader } from "@/components/ui"

export default function LoadingPage() {
    return (
        <AuthenticatedShell role="landowner">
            <PageHeader title="Landowner profile" subtitle="Loading your profile…" />
            <Loading />
        </AuthenticatedShell>
    )
}