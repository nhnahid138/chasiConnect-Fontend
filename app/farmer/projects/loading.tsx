import AuthenticatedShell from "@/components/AuthenticatedShell";
import { Loading, PageHeader } from "@/components/ui";

export default function LoadingFarmerProjects() {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="My projects" subtitle="Loading your projects…" />
      <Loading />
    </AuthenticatedShell>
  );
}
