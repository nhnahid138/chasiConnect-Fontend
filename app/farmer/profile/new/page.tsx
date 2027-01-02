import AuthenticatedShell from "@/components/AuthenticatedShell";
import { PageHeader } from "@/components/ui";
import ProfileForm from "./ProfileForm";
import { requireRole } from "@/lib/auth";

export default async function NewFarmerProfilePage() {
  await requireRole("Farmer");

  return (
    <AuthenticatedShell role="farmer">
      <PageHeader
        title="Create your farmer profile"
        subtitle="Share your farming experience so you can prepare projects on cashiConnect."
      />
      <ProfileForm />
    </AuthenticatedShell>
  );
}
