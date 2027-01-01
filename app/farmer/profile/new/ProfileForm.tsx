"use client";

import { useState, type FormEvent } from "react";
import { Button, Card, ErrorState, Input, Textarea } from "@/components/ui";
import { useApiClient } from "@/lib/api-client";

type FieldName = "experience_years" | "specialization" | "address" | "bio";
type FieldErrors = Partial<Record<FieldName, string>>;

export default function ProfileForm() {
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
    const experienceRaw = String(formData.get("experience_years") || "").trim();
    const experienceYears = Number(experienceRaw);
    const specialization = String(formData.get("specialization") || "").trim();
    const address = String(formData.get("address") || "").trim();
    const bio = String(formData.get("bio") || "").trim();
    const errors: FieldErrors = {};

    if (!experienceRaw || !Number.isInteger(experienceYears) || experienceYears < 0) {
      errors.experience_years = "Enter a whole number of 0 or more.";
    }
    if (!specialization) errors.specialization = "Enter your farming specialization.";
    else if (specialization.length > 100) errors.specialization = "Use 100 characters or fewer.";
    if (address.length < 3) errors.address = "Address must be at least 3 characters.";
    else if (address.length > 300) errors.address = "Use 300 characters or fewer.";
    if (bio.length > 300) errors.bio = "Use 300 characters or fewer.";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const body = {
        experience_years: experienceYears,
        specialization,
        address,
        ...(bio ? { bio } : {}),
      };
      await request<unknown>("farmer-profiles", {
        method: "POST",
        body: JSON.stringify(body),
      });
      setSaved(true);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Could not save the profile. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card title="Farmer details">
      {saved ? (
        <div role="status" className="flex flex-col gap-2">
          <p className="font-semibold text-deep">Your farmer profile was created.</p>
          <p className="text-muted">An administrator can now review your profile. Project creation requires this profile.</p>
        </div>
      ) : (
        <form className="flex flex-col gap-4" noValidate onSubmit={submit}>
          <Input
            label="Years of farming experience"
            name="experience_years"
            type="number"
            min={0}
            step={1}
            required
            error={fieldErrors.experience_years}
          />
          <Input
            label="Specialization"
            name="specialization"
            maxLength={100}
            required
            placeholder="For example, rice farming"
            error={fieldErrors.specialization}
          />
          <Input
            label="Address"
            name="address"
            minLength={3}
            maxLength={300}
            required
            autoComplete="street-address"
            error={fieldErrors.address}
          />
          <Textarea label="About your farming (optional)" name="bio" maxLength={300} error={fieldErrors.bio} />
          {serverError && <ErrorState message={serverError} />}
          <div className="flex flex-wrap gap-3">
            <Button type="submit" loading={submitting}>Create profile</Button>
          </div>
        </form>
      )}
    </Card>
  );
}
