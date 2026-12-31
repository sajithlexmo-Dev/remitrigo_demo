"use client";

import { useActionState, useEffect, useState } from "react";
import { submitGeneralApplication, type JoinState } from "@/app/careers/actions";
import { Icon } from "@/components/Icon";
import { PrivacyNote } from "@/components/PrivacyNote";
import { roles } from "@/lib/careers/roles";

const input =
  "w-full rounded-md border border-brand/40 bg-white px-4 py-3 text-[15px] text-black outline-none transition placeholder:text-black/35 focus:border-brand focus:ring-4 focus:ring-brand/10 aria-[invalid=true]:border-red-500";

export function JoinForm() {
  const [state, action, pending] = useActionState<JoinState, FormData>(submitGeneralApplication, { status: "idle" });

  if (state.status === "success") {
    return (
      <div role="status" className="py-10 text-center">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand text-white shadow-xl shadow-brand/30">
          <Icon name="check" className="h-10 w-10" />
        </span>
        <p className="mx-auto mt-8 max-w-md text-2xl font-semibold leading-snug">
          Thanks for applying. We have your application and will be in touch if it is a good fit.
        </p>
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

      <Field label="Full name" name="fullName" required error={e.fullName}>
        <input id="fullName" name="fullName" autoComplete="name" defaultValue={v.fullName} aria-invalid={!!e.fullName} className={input} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Email" name="email" required error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} aria-invalid={!!e.email} className={input} />
        </Field>
        <Field label="Phone" name="phone" required error={e.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} aria-invalid={!!e.phone} className={input} />
        </Field>
      </div>
      <Field label="Location (city and country)" name="location" required error={e.location}>
        <input id="location" name="location" autoComplete="address-level2" defaultValue={v.location} aria-invalid={!!e.location} className={input} placeholder="e.g. Kadawatha, Sri Lanka" />
      </Field>
      <div className="grid gap-6 sm:grid-cols-[1fr_12rem]">
        <RoleSelect initial={v.role ?? ""} error={e.role} />
        <Field label="Years of experience" name="experience" required error={e.experience}>
          <input
            id="experience"
            name="experience"
            type="number"
            inputMode="numeric"
            min={0}
            max={60}
            step={1}
            defaultValue={v.experience}
            aria-invalid={!!e.experience}
            className={input}
          />
        </Field>
      </div>
      <ResumeField error={e.cv} />
      <Field label="Short note: tell us about yourself" name="note" hint="Optional">
        <textarea id="note" name="note" rows={5} defaultValue={v.note} className={`${input} resize-y`} />
      </Field>

      <PrivacyNote />

      <button
        type="submit"
        disabled={pending}
        className="group inline-flex items-center gap-2 rounded-md bg-brand px-10 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Submitting…" : "Submit Application"}
        <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
      </button>
    </form>
  );
}

/** Role dropdown. "Apply for this role" links set #apply-<role id>, which picks the role here. */
function RoleSelect({ initial, error }: { initial: string; error?: string }) {
  const [role, setRole] = useState(initial);

  useEffect(() => {
    const pick = () => {
      const match = roles.find((r) => window.location.hash === `#apply-${r.id}`);
      if (match) setRole(match.option);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  return (
    <Field label="Role you are applying for" name="role" required error={error}>
      <select
        id="role"
        name="role"
        value={role}
        onChange={(event) => setRole(event.target.value)}
        aria-invalid={!!error}
        className={`${input} cursor-pointer`}
      >
        <option value="" disabled>
          Choose a role
        </option>
        {roles.map((r) => (
          <option key={r.id} value={r.option}>
            {r.option}
          </option>
        ))}
      </select>
    </Field>
  );
}

function ResumeField({ error }: { error?: string }) {
  const [fileName, setFileName] = useState("");
  return (
    <Field label="Upload resume" name="cv" required hint="PDF or Word, up to 5 MB" error={error}>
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
