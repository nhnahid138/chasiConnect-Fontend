import AuthenticatedShell from "@/components/AuthenticatedShell";
import { Loading, PageHeader } from "@/components/ui";

export default function LoadingEditFarmerProject() {
  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Edit project" subtitle="Loading project details…" />
      <Loading />
    </AuthenticatedShell>
  );
}
