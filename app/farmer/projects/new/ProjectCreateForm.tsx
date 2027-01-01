"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button, Card, ErrorState, Input, Select, Textarea } from "@/components/ui";
import { useApiClient } from "@/lib/api-client";
import type { AvailableLand } from "./types";

type FieldName = "land_id" | "title" | "crop_name" | "description" | "required_funding" | "start_date" | "end_date";
type FieldErrors = Partial<Record<FieldName, string>>;
const MAX_FUNDING = 9999999999.99;

export default function ProjectCreateForm({ lands }: { lands: AvailableLand[] }) {
  const { request } = useApiClient();
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setServerError("");

    const formData = new FormData(event.currentTarget);
    const landIdRaw = String(formData.get("land_id") || "");
    const landId = Number(landIdRaw);
    const title = String(formData.get("title") || "").trim();
    const cropName = String(formData.get("crop_name") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const fundingRaw = String(formData.get("required_funding") || "");
    const requiredFunding = Number(fundingRaw);
    const startDate = String(formData.get("start_date") || "");
    const endDate = String(formData.get("end_date") || "");
    const errors: FieldErrors = {};

    if (!Number.isInteger(landId) || landId < 1 || !lands.some((land) => land.id === landId)) {
      errors.land_id = "Choose an available land listing.";
    }
    if (title.length > 150) errors.title = "Use 150 characters or fewer.";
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
      await request<unknown>("projects", {
        method: "POST",
        body: JSON.stringify({
          land_id: landId,
          ...(title ? { title } : {}),
          crop_name: cropName,
          description,
          required_funding: requiredFunding,
          start_date: startDate,
          end_date: endDate,
        }),
      });
      setCreated(true);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Could not create the project. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card title="Project details">
      {created ? (
        <div role="status" className="flex flex-col gap-3">
          <p className="font-semibold text-deep">Project submitted for Admin review.</p>
          <p className="text-muted">The selected land is reserved while this project is reviewed.</p>
          <Link href="/farmer/projects">View my projects</Link>
        </div>
      ) : (
        <form className="flex flex-col gap-4" noValidate onSubmit={submit}>
          <Select label="Available land" name="land_id" defaultValue="" required error={fieldErrors.land_id}>
            <option value="" disabled>Select a land listing</option>
            {lands.map((land) => (
              <option key={land.id} value={land.id}>
                {land.land_name} · {land.location} · {land.land_size} {land.size_unit} · {land.soil_type} · ৳{land.rental_price}
              </option>
            ))}
          </Select>
          <Input label="Project title (optional)" name="title" maxLength={150} error={fieldErrors.title} />
          <Input label="Crop name" name="crop_name" maxLength={100} required error={fieldErrors.crop_name} />
          <Textarea label="Farming plan" name="description" maxLength={100} required error={fieldErrors.description} />
          <Input
            label="Required funding (BDT)"
            name="required_funding"
            type="number"
            min={0.01}
            max={MAX_FUNDING}
            step="0.01"
            required
            error={fieldErrors.required_funding}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <Input label="Start date" name="start_date" type="date" required error={fieldErrors.start_date} />
            <Input label="End date" name="end_date" type="date" required error={fieldErrors.end_date} />
          </div>
          {serverError && (
            <div className="flex flex-col gap-2">
              <ErrorState message={serverError} />
              {serverError.toLowerCase().includes("farmer profile") && <Link href="/farmer/profile/new">Create farmer profile</Link>}
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            <Button type="submit" loading={submitting}>Submit project</Button>
          </div>
        </form>
      )}
    </Card>
  );
}
