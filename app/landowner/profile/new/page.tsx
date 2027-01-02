import AuthenticatedShell from "@/components/AuthenticatedShell"
import { PageHeader } from "@/components/ui"
import { requireRole } from "@/lib/auth"
import ProfileForm from "./ProfileForm"

export default async function NewLandownerProfilePage() {
    await requireRole("Landowner")

    return (
        <AuthenticatedShell role="landowner">
            <PageHeader
                title="Create your landowner profile"
                subtitle="Tell farmers about yourself before you add land."
            />
            <ProfileForm />
        </AuthenticatedShell>
    )
}