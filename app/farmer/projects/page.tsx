import Link from "next/link";
import AuthenticatedShell from "@/components/AuthenticatedShell";
import { Empty, ErrorState, PageHeader } from "@/components/ui";
import { apiData } from "@/lib/api";
import { ApiError } from "@/lib/api-types";
import { requireRole } from "@/lib/auth";
import ProjectList from "./ProjectList";
import type { FarmerProject } from "./types";

export default async function FarmerProjectsPage() {
  await requireRole("Farmer");

  let projects: FarmerProject[] = [];
  let profileMissing = false;
  let errorMessage = "";
  try {
    projects = await apiData<FarmerProject[]>("/projects/my");
  } catch (error) {
    if (error instanceof ApiError && error.status === 404 && error.message === "Farmer profile not found") {
      profileMissing = true;
    } else {
      errorMessage = error instanceof Error ? error.message : "Could not load your projects.";
    }
  }

  return (
    <AuthenticatedShell role="farmer">
      <PageHeader
        title="My projects"
        subtitle="Review your farming plans, funding targets and current status."
        action={<Link href="/farmer/projects/new">New project</Link>}
      />
      {errorMessage ? (
        <ErrorState message={errorMessage} />
      ) : profileMissing ? (
        <Empty
          text="Create your farmer profile before managing projects."
          action={<Link href="/farmer/profile/new">Create farmer profile</Link>}
        />
      ) : projects.length ? (
        <ProjectList initialProjects={projects} />
      ) : (
        <Empty text="You haven’t created a farming project yet." action={<Link href="/farmer/projects/new">Create your first project</Link>} />
      )}
    </AuthenticatedShell>
  );
}
