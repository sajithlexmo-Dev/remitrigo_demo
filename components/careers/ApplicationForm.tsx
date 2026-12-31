"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { submitApplication, type ApplyState } from "@/app/careers/actions";
import { Icon } from "@/components/Icon";
import { PrivacyNote } from "@/components/PrivacyNote";

const input =
  "w-full rounded-md border border-brand/40 bg-white px-4 py-3 text-[15px] text-black outline-none transition placeholder:text-black/35 focus:border-brand focus:ring-4 focus:ring-brand/10 aria-[invalid=true]:border-red-500";

export function ApplicationForm({
  positions,
  selectedId,
}: {
  positions: { id: string; title: string }[];
  selectedId: string;
}) {
  const [state, action, pending] = useActionState<ApplyState, FormData>(submitApplication, { status: "idle" });

  if (state.status === "success") {
    return (
      <div role="status" className="py-10 text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand text-white shadow-xl shadow-brand/30">
          <Icon name="check" className="h-10 w-10" />
        </span>
        <h2 className="mt-8 text-3xl font-semibold">Thanks for applying.</h2>
        <p className="mx-auto mt-3 max-w-md text-lg text-black/65">
          We have your application and will be in touch if your experience is a good fit.
        </p>
        <Link href="/careers" className="mt-8 inline-block font-semibold text-brand hover:underline">
          Back to Careers
        </Link>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form key={state.attempt ?? 0} action={action} noValidate className="space-y-6">
      {e.form && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {e.form}
        </p>
      )}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="First Name" name="firstName" required error={e.firstName}>
          <input id="firstName" name="firstName" autoComplete="given-name" defaultValue={v.firstName} aria-invalid={!!e.firstName} className={input} />
        </Field>
        <Field label="Last Name" name="lastName">
          <input id="lastName" name="lastName" autoComplete="family-name" defaultValue={v.lastName} className={input} />
        </Field>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Mobile Number" name="mobile" required error={e.mobile}>
          <input id="mobile" name="mobile" type="tel" autoComplete="tel" defaultValue={v.mobile} aria-invalid={!!e.mobile} className={input} />
        </Field>
        <Field label="Email" name="email" required error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} aria-invalid={!!e.email} className={input} />
        </Field>
      </div>

      <Field label="Position" name="positionId" required error={e.positionId}>
        <select
          id="positionId"
          name="positionId"
          defaultValue={v.positionId ?? selectedId}
          aria-invalid={!!e.positionId}
          className={`${input} cursor-pointer`}
        >
          {positions.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </Field>

      <CvField error={e.cv} />

      <Field label="Message" name="message">
        <textarea id="message" name="message" rows={5} defaultValue={v.message} className={`${input} resize-y`} />
      </Field>

      {state.status === "error" && v.positionId && (
        <p className="text-sm text-black/55">If you had chosen a CV, please choose it again before submitting.</p>
      )}

      <PrivacyNote />

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center gap-2 rounded-md bg-brand px-10 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Submitting…" : "Submit"}
        <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
      </button>
    </form>
  );
}

/** Own component so the chosen file name resets whenever the form re-mounts */
function CvField({ error }: { error?: string }) {
  const [fileName, setFileName] = useState("");
  return (
    <Field label="Upload Your CV" name="cv" hint="PDF or Word, up to 5 MB" error={error}>
      <label
        htmlFor="cv"
        className={`flex cursor-pointer items-center gap-4 rounded-md border border-dashed bg-brand/[0.03] px-4 py-4 transition hover:border-brand hover:bg-brand/5 ${
          error ? "border-red-500" : "border-brand/40"
        }`}
      >
        <span className="rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white">Choose file</span>
        <span className="truncate text-sm text-black/60">{fileName || "No file chosen"}</span>
      </label>
      <input
        id="cv"
        name="cv"
        type="file"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="sr-only"
        onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")}
      />
    </Field>
  );
}

function Field({
  label,
  name,
  hint,
  required,
  error,
  children,
}: {
  label: string;
  name: string;
  hint?: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 flex items-baseline justify-between gap-2 text-sm font-semibold">
        <span>
          {label}
          {required && <span className="text-brand"> *</span>}
        </span>
        {hint && <span className="text-xs font-normal text-black/45">{hint}</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
