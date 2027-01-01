import AuthenticatedShell from "@/components/AuthenticatedShell"
import { Loading, PageHeader } from "@/components/ui"

export default function LoadingPage() {
    return (
        <AuthenticatedShell role="landowner">
            <PageHeader title="Create your landowner profile" subtitle="Loading profile form…" />
            <Loading />
        </AuthenticatedShell>
    )
}