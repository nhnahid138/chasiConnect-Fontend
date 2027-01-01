"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge, Button, ConfirmModal, DataTable, ErrorState } from "@/components/ui";
import { useApiClient } from "@/lib/api-client";
import type { FarmerProject } from "./types";

function formatFunding(value: number | string) {
  return new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 2 }).format(Number(value));
}

export default function ProjectList({ initialProjects }: { initialProjects: FarmerProject[] }) {
  const { request } = useApiClient();
  const [projects, setProjects] = useState(initialProjects);
  const [selected, setSelected] = useState<FarmerProject | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function deleteProject() {
    if (!selected) return;
    setDeleting(true);
    setError("");
    setSuccess("");
    try {
      await request<unknown>(`projects/${selected.id}`, { method: "DELETE" });
      const name = selected.title || selected.crop_name;
      setProjects((current) => current.filter((project) => project.id !== selected.id));
      setSelected(null);
      setSuccess(`${name} was deleted.`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete the project.");
      setSelected(null);
    } finally {
      setDeleting(false);
    }
  }

  const rows = projects.map((project) => {
    const pending = project.status === "pending";
    return {
      id: project.id,
      cells: [
        <span key="name" className="font-semibold">{project.title || project.crop_name}</span>,
        project.crop_name,
        formatFunding(project.required_funding),
        `${project.start_date.slice(0, 10)} – ${project.end_date.slice(0, 10)}`,
        <Badge key="status" status={project.status} />,
        <div key="actions" className="flex flex-wrap gap-2">
          <Link href={`/farmer/projects/${project.id}`}>View</Link>
          {pending && <Link href={`/farmer/projects/${project.id}/edit`}>Edit</Link>}
          {pending && <Button type="button" variant="danger" onClick={() => setSelected(project)}>Delete</Button>}
        </div>,
      ],
    };
  });

  return (
    <div className="flex flex-col gap-[18px]">
      {error && <ErrorState message={error} />}
      {success && <p role="status" className="font-semibold text-deep">{success}</p>}
      <DataTable columns={["Project", "Crop", "Funding target", "Dates", "Status", "Actions"]} rows={rows} />
      <ConfirmModal
        open={selected !== null}
        title={`Delete ${selected?.title || selected?.crop_name || "project"}?`}
        loading={deleting}
        onConfirm={deleteProject}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}
