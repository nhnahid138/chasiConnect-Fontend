import AuthenticatedShell from "@/components/AuthenticatedShell";
import { Loading, PageHeader } from "@/components/ui";

export default function LoadingNewFarmerProfile() {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Create your farmer profile" subtitle="Loading profile form…" />
      <Loading />
    </AuthenticatedShell>
  );
}
