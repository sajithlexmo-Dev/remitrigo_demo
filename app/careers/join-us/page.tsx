import type { Metadata } from "next";
import { Breadcrumbs, HiringBanner } from "@/components/careers/CareersUi";
import { JoinForm } from "@/components/careers/JoinForm";
import { Icon } from "@/components/Icon";
import { applySteps, lookFor, roles } from "@/lib/careers/roles";
import { RETENTION_MONTHS } from "@/lib/careers/retention";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Join Us | Careers",
  description:
    "Roles we hire for at Remitrigo Pvt Ltd: estimators, contract administrators, marketers, project managers, accountants and bookkeepers. Apply online.",
};

export default function JoinUsPage() {
  return (
    <>
      <HiringBanner title="Join our team" label="Careers" />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/careers", label: "Careers" }, { label: "Join us" }]} />

      {/* Roles we hire for */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">Roles we hire for</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Where you could fit.</h2>
        </div>
        <ul className="mt-12 grid items-start gap-5 md:grid-cols-2">
          {roles.map((role) => (
            <li key={role.id}>
              <details className="group rounded-3xl bg-white ring-1 ring-black/10 transition open:ring-brand hover:ring-brand/60">
                <summary className="flex cursor-pointer list-none items-start gap-4 p-6 md:p-7 [&::-webkit-details-marker]:hidden">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand/10 text-brand transition group-open:bg-brand group-open:text-white">
                    <Icon name={role.icon} className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xl font-semibold">{role.title}</span>
                    <span className="mt-1 block text-black/65">{role.summary}</span>
                    <span className="mt-3 inline-block text-sm font-semibold text-brand group-open:hidden">
                      View job description
                    </span>
                  </span>
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/10 text-xl leading-none text-brand transition group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-7 md:px-7">
                  <dl className="grid gap-3 rounded-2xl bg-cream p-5 sm:grid-cols-2">
                    {role.details.map((d) => (
                      <div key={d.label}>
                        <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-black/50">{d.label}</dt>
                        <dd className="mt-1 font-medium">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <a
                    href={`#apply-${role.id}`}
                    className="mt-5 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-brand-dark"
                  >
                    Apply for this role
                    <Icon name="arrow" className="h-4 w-4" />
                  </a>
                </div>
              </details>
            </li>
          ))}
        </ul>
      </section>

      {/* What we look for + How to apply */}
      <section className="bg-cream py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">What we look for</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">What we look for.</h2>
            <ul className="mt-8 space-y-3">
              {lookFor.map((item) => (
                <li key={item} className="flex items-start gap-3 rounded-xl bg-white px-5 py-4 ring-1 ring-black/5">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <Icon name="check" className="h-3 w-3" />
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">How to apply</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">How to apply.</h2>
            <ol className="relative mt-8 space-y-6 before:absolute before:bottom-6 before:left-6 before:top-6 before:w-px before:bg-brand/20">
              {applySteps.map((step, i) => (
                <li key={step.title} className="relative flex gap-5">
                  <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand text-lg font-semibold text-white shadow-lg shadow-brand/30 ring-4 ring-cream">
                    {i + 1}
                  </span>
                  <div className="pt-2.5">
                    <h3 className="text-lg font-semibold">{step.title}</h3>
                    <p className="mt-1 text-black/65">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="relative scroll-mt-24 overflow-hidden px-5 py-20 sm:px-8 md:py-24">
        {roles.map((r) => (
          // Anchor targets for "Apply for this role", so the page scrolls to the form
          <span key={r.id} id={`apply-${r.id}`} className="absolute top-0 scroll-mt-24" aria-hidden="true" />
        ))}
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Apply now</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Send your application.</h2>
        </div>
        <div className="relative mx-auto mt-10 max-w-2xl rounded-[2rem] bg-white p-6 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.25)] ring-1 ring-black/5 sm:p-10">
          <JoinForm />
        </div>

        <div className="mx-auto mt-12 max-w-2xl rounded-[2rem] bg-gradient-to-br from-brand to-brand-dark px-8 py-10 text-center text-white">
          <h2 className="text-2xl font-semibold md:text-3xl">Don&apos;t see your role?</h2>
          <p className="mx-auto mt-3 max-w-md text-white/85">
            Send us your resume anyway at{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-white underline underline-offset-4">
              {site.email}
            </a>
            . We will keep it on file for up to {RETENTION_MONTHS} months for future openings.
          </p>
        </div>
      </section>
    </>
  );
}
