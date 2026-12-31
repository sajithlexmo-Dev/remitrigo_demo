"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { clientAddress, rateLimit } from "@/lib/rate-limit";
import { adminConfigured, endSession, passwordMatches, requireAdmin, startSession } from "@/lib/admin/auth";
import {
  createPosition,
  deleteApplication,
  deletePosition,
  getPositionById,
  updatePosition,
  type PositionInput,
} from "@/lib/careers/store";

/* ---------- Sign in / out ---------- */

// Slow down password guessing: 5 wrong passwords per address every 15 minutes, plus an
// overall cap so rotating addresses (or a faked x-forwarded-for header) doesn't get around it.
const WINDOW = 15 * 60_000;
const PER_ADDRESS = 5;
const OVERALL = 50;

export async function login(_prev: { error?: string }, formData: FormData): Promise<{ error?: string }> {
  if (!adminConfigured()) {
    return { error: "Admin is not set up yet. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET to the server environment." };
  }
  const key = `login:${await clientAddress()}`;
  if (rateLimit.peek(key, PER_ADDRESS) || rateLimit.peek("login:all", OVERALL)) {
    return { error: "Too many attempts. Please wait 15 minutes and try again." };
  }

  if (!passwordMatches(String(formData.get("password") ?? ""))) {
    rateLimit(key, PER_ADDRESS, WINDOW);
    rateLimit("login:all", OVERALL, WINDOW);
    await new Promise((r) => setTimeout(r, 600));
    return { error: "That password is not right." };
  }

  rateLimit.clear(key);
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

/* ---------- Positions ---------- */

export type PositionFormState = { error?: string; values?: Record<string, string> };

const lines = (value: string) =>
  value
    .split(/\r?\n/)
    .map((line) => line.replace(/^[\s•*-]+/, "").trim())
    .filter(Boolean);

function readPosition(formData: FormData): { input?: PositionInput; error?: string; values: Record<string, string> } {
  const keys = ["title", "location", "employmentType", "summary", "responsibilities", "requirements", "qualifications", "offer", "status"];
  const values = Object.fromEntries(keys.map((k) => [k, String(formData.get(k) ?? "").trim()]));
  if (!values.title) return { error: "Please enter a job title.", values };
  if (!values.summary) return { error: "Please add a job description.", values };
  return {
    values,
    input: {
      title: values.title.slice(0, 120),
      location: values.location.slice(0, 80),
      employmentType: values.employmentType.slice(0, 80),
      summary: values.summary.slice(0, 4000),
      responsibilities: lines(values.responsibilities),
      requirements: lines(values.requirements),
      qualifications: values.qualifications.slice(0, 4000),
      offer: lines(values.offer),
      status: values.status === "closed" ? "closed" : "open",
    },
  };
}

export async function savePosition(
  id: string | null,
  _prev: PositionFormState,
  formData: FormData,
): Promise<PositionFormState> {
  await requireAdmin();
  const { input, error, values } = readPosition(formData);
  if (!input) return { error, values };

  if (id) {
    if (!(await getPositionById(id))) return { error: "This position no longer exists.", values };
    await updatePosition(id, input);
  } else {
    await createPosition(input);
  }
  updateTag("positions");
  redirect("/admin?saved=1");
}

export async function setPositionStatus(id: string, status: "open" | "closed") {
  await requireAdmin();
  await updatePosition(id, { status });
  updateTag("positions");
}

export async function removePosition(id: string) {
  await requireAdmin();
  await deletePosition(id);
  updateTag("positions");
}

export async function removeApplication(id: string) {
  await requireAdmin();
  await deleteApplication(id);
  updateTag("positions");
}
