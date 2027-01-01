import AuthenticatedShell from "@/components/AuthenticatedShell";
import { Loading, PageHeader } from "@/components/ui";

export default function LoadingFarmerProfile() {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Farmer profile" subtitle="Loading your profile…" />
      <Loading />
    </AuthenticatedShell>
  );
}
