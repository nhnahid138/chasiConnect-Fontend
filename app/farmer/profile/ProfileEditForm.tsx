"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button, ErrorState, Input, Textarea } from "@/components/ui";
import { useApiClient } from "@/lib/api-client";

type FarmerProfile = {
  id: number;
  experience_years: number;
  specialization: string;
  bio: string | null;
  address: string;
};
type FieldName = "experience_years" | "specialization" | "address" | "bio";
type FieldErrors = Partial<Record<FieldName, string>>;

export default function ProfileEditForm({ profile }: { profile: FarmerProfile }) {
  const router = useRouter();
  const { request } = useApiClient();
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setServerError("");
    setSuccess(false);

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
        bio: bio || null,
      };
      await request<unknown>(`farmer-profiles/${profile.id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });
      setSuccess(true);
      router.refresh();
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Could not update your farmer profile.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="flex flex-col gap-4" noValidate onSubmit={submit}>
      <Input
        label="Years of farming experience"
        name="experience_years"
        type="number"
        min={0}
        step={1}
        defaultValue={profile.experience_years}
        required
        error={fieldErrors.experience_years}
      />
      <Input
        label="Specialization"
        name="specialization"
        maxLength={100}
        defaultValue={profile.specialization}
        required
        error={fieldErrors.specialization}
      />
      <Input
        label="Address"
        name="address"
        minLength={3}
        maxLength={300}
        defaultValue={profile.address}
        required
        autoComplete="street-address"
        error={fieldErrors.address}
      />
      <Textarea label="About your farming (optional)" name="bio" maxLength={300} defaultValue={profile.bio || ""} error={fieldErrors.bio} />
      {serverError && <ErrorState message={serverError} />}
      {success && <p role="status" className="text-sm font-semibold text-deep">Profile updated.</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" loading={submitting}>Save changes</Button>
      </div>
    </form>
  );
}
