import AuthenticatedShell from "@/components/AuthenticatedShell";
import { Loading, PageHeader } from "@/components/ui";

export default function LoadingNewFarmerProject() {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Create a farming project" subtitle="Loading available land…" />
      <Loading />
    </AuthenticatedShell>
  );
}
