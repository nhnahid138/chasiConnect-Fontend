import "server-only";

import { redirect } from "next/navigation";
import { apiData } from "@/lib/api";
import { ApiError } from "@/lib/api-types";

export type UserRole = "Admin" | "Farmer" | "Investor" | "Landowner";

export type AuthUser = {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  status: string;
  email_verified: boolean;
  role: UserRole;
  created_at: string;
};

const homeByRole: Record<UserRole, string> = {
  Admin: "/admin/dashboard",
  Farmer: "/farmer/dashboard",
  Investor: "/investor/dashboard",
  Landowner: "/landowner/dashboard",
};

export async function getCurrentUser(): Promise<AuthUser | null> {
  try {
    return await apiData<AuthUser>("/auth/me");
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) return null;
    throw error;
  }
}

export async function requireUser(): Promise<AuthUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireRole(...allowedRoles: UserRole[]): Promise<AuthUser> {
  const user = await requireUser();
  if (!allowedRoles.includes(user.role)) redirect(homeByRole[user.role]);
  return user;
}
