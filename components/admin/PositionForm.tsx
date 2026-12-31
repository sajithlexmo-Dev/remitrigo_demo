"use client";

import { useActionState } from "react";
import { savePosition, type PositionFormState } from "@/app/admin/actions";
import type { Position } from "@/lib/careers/types";
import { adminInput } from "./AdminUi";

export function PositionForm({ position }: { position?: Position }) {
  const [state, action, pending] = useActionState<PositionFormState, FormData>(
    savePosition.bind(null, position?.id ?? null),
    {},
  );

  const initial: Record<string, string> = state.values ?? {
    title: position?.title ?? "",
    location: position?.location ?? "",
    employmentType: position?.employmentType ?? "",
    summary: position?.summary ?? "",
    responsibilities: position?.responsibilities.join("\n") ?? "",
    requirements: position?.requirements.join("\n") ?? "",
    qualifications: position?.qualifications ?? "",
    offer: position?.offer.join("\n") ?? "",
    status: position?.status ?? "open",
  };

  return (
    <form key={JSON.stringify(state.values ?? {})} action={action} className="space-y-6 rounded-[2rem] bg-white p-6 ring-1 ring-black/5 sm:p-10">
      {state.error && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <Field label="Job title" name="title" required>
        <input id="title" name="title" required defaultValue={initial.title} className={adminInput} placeholder="e.g. Estimator" />
      </Field>

      <div className="grid gap-6 sm:grid-cols-3">
        <Field label="Location" name="location">
          <input id="location" name="location" defaultValue={initial.location} className={adminInput} placeholder="e.g. On-site, Kadawatha" />
        </Field>
        <Field label="Employment type" name="employmentType">
          <input id="employmentType" name="employmentType" defaultValue={initial.employmentType} className={adminInput} placeholder="e.g. Full time" />
        </Field>
        <Field label="Status" name="status">
          <select id="status" name="status" defaultValue={initial.status} className={adminInput}>
            <option value="open">Open: shown on Careers page</option>
            <option value="closed">Closed: hidden</option>
          </select>
        </Field>
      </div>

      <Field label="Job description" name="summary" required>
        <textarea id="summary" name="summary" rows={4} required defaultValue={initial.summary} className={adminInput} />
      </Field>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Key responsibilities" name="responsibilities" hint="One per line">
          <textarea id="responsibilities" name="responsibilities" rows={7} defaultValue={initial.responsibilities} className={adminInput} />
        </Field>
        <Field label="Requirements" name="requirements" hint="One per line">
          <textarea id="requirements" name="requirements" rows={7} defaultValue={initial.requirements} className={adminInput} />
        </Field>
        <Field label="Qualifications" name="qualifications" hint="Paragraph text">
          <textarea id="qualifications" name="qualifications" rows={5} defaultValue={initial.qualifications} className={adminInput} />
        </Field>
        <Field label="What we offer" name="offer" hint="One per line">
          <textarea id="offer" name="offer" rows={5} defaultValue={initial.offer} className={adminInput} />
        </Field>
      </div>

      <div className="flex justify-end">
        <button
          disabled={pending}
          className="rounded-full bg-brand px-8 py-3.5 font-semibold text-white transition hover:bg-brand-dark disabled:opacity-70"
        >
          {pending ? "Saving…" : position ? "Save changes" : "Add position"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  hint,
  required,
  children,
}: {
  label: string;
  name: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 flex items-baseline justify-between text-sm font-semibold">
        <span>
          {label}
          {required && <span className="text-brand"> *</span>}
        </span>
        {hint && <span className="text-xs font-normal text-black/45">{hint}</span>}
      </label>
      {children}
    </div>
  );
}
