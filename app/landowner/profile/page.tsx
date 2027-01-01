import Link from "next/link"
import AuthenticatedShell from "@/components/AuthenticatedShell"
import { Button, Card, Empty, ErrorState, PageHeader } from "@/components/ui"
import { apiData } from "@/lib/api"
import { ApiError } from "@/lib/api-types"
import { requireRole } from "@/lib/auth"
import ProfileEditForm, { LandownerProfile } from "./ProfileEditForm"

export default async function LandownerProfilePage() {
    await requireRole("Landowner")

    let profile: LandownerProfile | null = null
    let errorMsg: string = ""

    try {
        profile = await apiData<LandownerProfile>("landowner-profiles/me")
    }
    catch (error) {
        if (!(error instanceof ApiError && error.status === 404)) {
            errorMsg = error instanceof Error ? error.message : "Could not load your profile."
        }
    }

    return (
        <AuthenticatedShell role="landowner">
            <PageHeader title="Landowner profile" subtitle="Your details that farmers can trust." />
            {
                (errorMsg) ? (
                    <ErrorState message={errorMsg} />
                ) : (profile) ? (
                    <div className="grid gap-[18px] lg:grid-cols-2">
                        <Card title="Profile details">
                            <dl className="grid gap-4">
                                <div><dt className="text-muted">Address</dt><dd className="font-semibold">{profile.address}</dd></div>
                                <div><dt className="text-muted">Occupation</dt><dd className="font-semibold">{profile.occupation || "Not added."}</dd></div>
                                <div><dt className="text-muted">About</dt><dd className="font-semibold">{profile.bio || "No bio added."}</dd></div>
                            </dl>
                        </Card>
                        <Card title="Update your details">
                            <ProfileEditForm profile={profile} />
                        </Card>
                    </div>
                ) : (
                    <Empty
                        text="You haven't created a landowner profile yet. A profile is required before you can add land."
                        action={<Link href="/landowner/profile/new"><Button>Create landowner profile</Button></Link>}
                    />
                )
            }
        </AuthenticatedShell>
    )
}