import AuthenticatedShell from "@/components/AuthenticatedShell";
import { Empty, ErrorState, PageHeader } from "@/components/ui";
import { apiData } from "@/lib/api";
import { requireRole } from "@/lib/auth";
import ProjectCreateForm from "./ProjectCreateForm";
import type { AvailableLand } from "./types";

export default async function NewFarmerProjectPage() {
  await requireRole("Farmer");

  let lands: AvailableLand[] = [];
  let errorMessage = "";
  try {
    lands = await apiData<AvailableLand[]>("/lands?availability_status=available&page=1&limit=100");
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Could not load available land.";
  }

  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Create a farming project" subtitle="Choose available land, set a funding target and describe your crop plan." />
      {errorMessage ? (
        <ErrorState message={errorMessage} />
      ) : lands.length === 0 ? (
        <Empty text="There is no available land to select right now. Browse land listings and try again later." />
      ) : (
        <ProjectCreateForm lands={lands} />
      )}
    </AuthenticatedShell>
  );
}
