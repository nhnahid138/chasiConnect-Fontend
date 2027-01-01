import Link from "next/link";
import AuthenticatedShell from "@/components/AuthenticatedShell";
import { Badge, Button, Card, Empty, ErrorState, PageHeader } from "@/components/ui";
import { apiData } from "@/lib/api";
import { ApiError } from "@/lib/api-types";
import { requireRole } from "@/lib/auth";
import ProfileEditForm from "./ProfileEditForm";

type FarmerProfile = {
  id: number;
  experience_years: number;
  specialization: string;
  bio: string | null;
  address: string;
  verification_status: string;
};

export default async function FarmerProfilePage() {
  await requireRole("Farmer");

  let profile: FarmerProfile | null = null;
  let errorMessage = "";
  try {
    profile = await apiData<FarmerProfile>("/farmer-profiles/me");
  } catch (error) {
    if (!(error instanceof ApiError && error.status === 404)) {
      errorMessage = error instanceof Error ? error.message : "Could not load your farmer profile.";
    }
  }

  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Farmer profile" subtitle="Your farming details and verification status." />
      {errorMessage ? (
        <ErrorState message={errorMessage} />
      ) : profile ? (
        <div className="grid gap-[18px] lg:grid-cols-2">
          <Card title="Profile details">
            <div className="mb-5 flex items-center justify-between gap-3">
              <span>Verification status</span>
              <Badge status={profile.verification_status} />
            </div>
            <dl className="grid gap-4">
              <div><dt className="text-muted">Specialization</dt><dd className="font-semibold">{profile.specialization}</dd></div>
              <div><dt className="text-muted">Farming experience</dt><dd className="font-semibold">{profile.experience_years} years</dd></div>
              <div><dt className="text-muted">Address</dt><dd className="font-semibold">{profile.address}</dd></div>
              <div><dt className="text-muted">About</dt><dd className="font-semibold">{profile.bio || "No bio added."}</dd></div>
            </dl>
          </Card>
          <Card title="Update your details">
            <ProfileEditForm key={profile.id} profile={profile} />
          </Card>
        </div>
      ) : (
        <Empty
          text="You haven’t created a farmer profile yet. A profile is required before you can create a project."
          action={<Link href="/farmer/profile/new"><Button>Create farmer profile</Button></Link>}
        />
      )}
    </AuthenticatedShell>
  );
}
