"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Card, ErrorState, Input, Textarea } from "@/components/ui";
import { useApiClient } from "@/lib/api-client";
import type { FarmerProject } from "../../types";

type FieldName = "title" | "crop_name" | "description" | "required_funding" | "start_date" | "end_date";
type FieldErrors = Partial<Record<FieldName, string>>;
const MAX_FUNDING = 9999999999.99;

function dateInputValue(value: string) {
  return value.slice(0, 10);
}

export default function ProjectEditForm({ project }: { project: FarmerProject }) {
  const { request } = useApiClient();
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setServerError("");

    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") || "").trim();
    const cropName = String(formData.get("crop_name") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const fundingRaw = String(formData.get("required_funding") || "");
    const requiredFunding = Number(fundingRaw);
    const startDate = String(formData.get("start_date") || "");
    const endDate = String(formData.get("end_date") || "");
    const errors: FieldErrors = {};

    if (title.length > 150) errors.title = "Use 150 characters or fewer.";
    else if (project.title && !title) errors.title = "A saved title cannot be cleared; enter a title from 1 to 150 characters.";
    if (!cropName) errors.crop_name = "Enter the crop name.";
    else if (cropName.length > 100) errors.crop_name = "Use 100 characters or fewer.";
    if (!description) errors.description = "Describe the farming plan.";
    else if (description.length > 100) errors.description = "Use 100 characters or fewer.";
    if (!fundingRaw || !/^\d+(\.\d{1,2})?$/.test(fundingRaw) || !Number.isFinite(requiredFunding) || requiredFunding < 0.01 || requiredFunding > MAX_FUNDING) {
      errors.required_funding = "Enter a funding target from ৳0.01 to ৳9,999,999,999.99.";
    }
    if (!startDate) errors.start_date = "Choose a start date.";
    if (!endDate) errors.end_date = "Choose an end date.";
    if (startDate && endDate && startDate > endDate) {
      errors.start_date = "Start date must be on or before the end date.";
      errors.end_date = "End date must be on or after the start date.";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      await request<unknown>(`projects/${project.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          ...(title ? { title } : {}),
          crop_name: cropName,
          description,
          required_funding: requiredFunding,
          start_date: startDate,
          end_date: endDate,
        }),
      });
      setSaved(true);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Could not update the project. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card title="Project details">
      {saved ? (
        <div role="status" className="flex flex-col gap-3">
          <p className="font-semibold text-deep">Project changes saved.</p>
          <Link href="/farmer/projects">Back to my projects</Link>
        </div>
      ) : (
        <form className="flex flex-col gap-4" noValidate onSubmit={submit}>
          <Input label="Project title (optional)" name="title" maxLength={150} defaultValue={project.title || ""} error={fieldErrors.title} />
          <Input label="Crop name" name="crop_name" maxLength={100} required defaultValue={project.crop_name} error={fieldErrors.crop_name} />
          <Textarea label="Farming plan" name="description" maxLength={100} required defaultValue={project.description} error={fieldErrors.description} />
          <Input
            label="Required funding (BDT)"
            name="required_funding"
            type="number"
            min={0.01}
            max={MAX_FUNDING}
            step="0.01"
            required
            defaultValue={Number(project.required_funding)}
            error={fieldErrors.required_funding}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Start date" name="start_date" type="date" required defaultValue={dateInputValue(project.start_date)} error={fieldErrors.start_date} />
            <Input label="End date" name="end_date" type="date" required defaultValue={dateInputValue(project.end_date)} error={fieldErrors.end_date} />
          </div>
          {serverError && <ErrorState message={serverError} />}
          <div className="flex flex-wrap gap-3">
            <Button type="submit" loading={submitting}>Save changes</Button>
            <Link href="/farmer/projects">Cancel</Link>
          </div>
        </form>
      )}
    </Card>
  );
}
