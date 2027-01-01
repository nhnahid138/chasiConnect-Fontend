import Link from "next/link";
import { notFound } from "next/navigation";
import AuthenticatedShell from "@/components/AuthenticatedShell";
import { Empty, PageHeader } from "@/components/ui";
import { apiData } from "@/lib/api";
import { requireRole } from "@/lib/auth";
import ProjectEditForm from "./ProjectEditForm";
import type { FarmerProject } from "../../types";

export default async function EditFarmerProjectPage({ params }: { params: Promise<{ id: string }> }) {
  await requireRole("Farmer");
  const { id: rawId } = await params;
  const projectId = Number(rawId);
  if (!Number.isInteger(projectId) || projectId < 1) notFound();

  const projects = await apiData<FarmerProject[]>("/projects/my");
  const project = projects.find((item) => item.id === projectId);
  if (!project) notFound();

  return (
    <AuthenticatedShell role="farmer">
      <PageHeader title="Edit project" subtitle={project.title || project.crop_name} />
      {project.status === "pending" ? (
        <ProjectEditForm project={project} />
      ) : (
        <Empty
          text="Only pending projects can be edited."
          action={<Link href="/farmer/projects">Back to my projects</Link>}
        />
      )}
    </AuthenticatedShell>
  );
}
