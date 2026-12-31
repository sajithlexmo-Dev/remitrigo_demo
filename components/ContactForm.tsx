"use client";

import { useActionState } from "react";
import { sendContactMessage, type ContactState } from "@/app/contact/actions";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { PrivacyNote } from "./PrivacyNote";

const initialState: ContactState = { status: "idle" };

const fieldClass =
  "peer w-full border-0 border-b border-black/15 bg-transparent px-1 pb-3 pt-2 text-[15px] text-black outline-none transition placeholder:text-black/40 focus:border-brand aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  if (state.status === "success") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-center justify-center text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-brand text-white shadow-xl shadow-brand/30">
          <Icon name="check" className="h-10 w-10" />
        </span>
        <p className="mt-8 max-w-sm text-2xl font-semibold leading-snug">
          Thanks. We have your message and will be in touch soon.
        </p>
      </div>
    );
  }

  const v = state.values ?? {};
  const e = state.errors ?? {};

  return (
    <form key={state.attempt ?? 0} action={formAction} noValidate className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
      {state.status === "send_failed" && (
        <div role="alert" className="rounded-md border border-brand/20 bg-brand/5 px-5 py-4 text-sm text-black/80 sm:col-span-2">
          Sorry, your message didn&apos;t send. Please try again, or email us at{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-brand underline">
            {site.email}
          </a>{" "}
          or call{" "}
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="font-semibold text-brand underline">
            {site.phone}
          </a>
          .
        </div>
      )}
      {/* Spam trap: hidden from people, but bots tend to fill it in */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <Field label="First name" name="firstName" error={e.firstName}>
        <input id="firstName" name="firstName" autoComplete="given-name" required defaultValue={v.firstName} aria-invalid={!!e.firstName} className={fieldClass} placeholder="Your first name" />
      </Field>
      <Field label="Last name" name="lastName" error={e.lastName}>
        <input id="lastName" name="lastName" autoComplete="family-name" required defaultValue={v.lastName} aria-invalid={!!e.lastName} className={fieldClass} placeholder="Your last name" />
      </Field>
      <Field label="Email" name="email" error={e.email} className="sm:col-span-2">
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={v.email} aria-invalid={!!e.email} className={fieldClass} placeholder="you@example.com" />
      </Field>
      <Field label="Subject" name="subject" error={e.subject} className="sm:col-span-2">
        <input id="subject" name="subject" required defaultValue={v.subject} aria-invalid={!!e.subject} className={fieldClass} placeholder="What is it about?" />
      </Field>
      <Field label="Message" name="message" error={e.message} className="sm:col-span-2">
        <textarea id="message" name="message" rows={5} required defaultValue={v.message} aria-invalid={!!e.message} className={`${fieldClass} resize-y`} placeholder="Tell us how we can help" />
      </Field>

      <PrivacyNote className="sm:col-span-2" />

      <div className="flex justify-end sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center gap-2 rounded-md bg-brand px-9 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-brand-dark disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Sending…" : "Send Message"}
          <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  className = "",
  children,
}: {
  label: string;
  name: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="text-xs font-semibold uppercase tracking-[0.14em] text-black/55">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
