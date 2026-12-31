import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { ButtonLink, PageHero } from "@/components/Sections";
import { getOpenPositions } from "@/lib/careers/data";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join a team that supports builders and tradies across Australia. Real work, real impact. See our open positions.",
};

const reasons = [
  { icon: "hardhat" as const, title: "Meaningful work.", text: "Your work helps real Australian businesses grow." },
  { icon: "chart" as const, title: "Industry focus.", text: "Build deep experience in the building and trade sector." },
  { icon: "users" as const, title: "Supportive team.", text: "Clear communication and people who have your back." },
  { icon: "clipboard" as const, title: "Room to grow.", text: "Learn, take on more and move forward with us." },
  { icon: "map" as const, title: "On-site together.", text: "Work side by side with the team in Kadawatha." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        image={photos.teamDesk}
        title="Build your career with us."
        intro="Join a team that supports builders and tradies across Australia. Real work, real impact."
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-2">
        <div data-reveal>
          <p className="eyebrow">Life at Remitrigo</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">
            Work that matters to the building industry.
          </h2>
        </div>
        <div className="space-y-4 text-lg leading-relaxed text-black/70">
          <p>
            At Remitrigo Pvt Ltd, our people are the business. Every day, they help builders and tradies across
            Australia quote faster, run jobs smoother and keep their books clean.
          </p>
          <p>
            If you are good at what you do and like being part of something that makes a real difference, we would
            like to hear from you.
          </p>
          <div className="pt-4">
            <ButtonLink href="#open-positions">See Open Positions</ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div data-reveal className="text-center">
            <p className="eyebrow">Why work with us</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">More than a job.</h2>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {reasons.map((r) => (
              <li
                key={r.title}
                className="group rounded-3xl bg-white p-7 ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(126,7,0,0.35)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                  <Icon name={r.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 text-black/65">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <OpenPositions />
    </>
  );
}

async function OpenPositions() {
  const positions = await getOpenPositions();
  return (
    <section id="open-positions" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div data-reveal>
          <p className="eyebrow">Open positions</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Join our team.</h2>
        </div>
        {positions.length > 0 ? (
          <p className="text-black/60">
            {positions.length} open role{positions.length === 1 ? "" : "s"}
          </p>
        ) : (
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
          >
            See Available Jobs
            <Icon name="arrow" className="h-4 w-4" />
            <span className="sr-only">(opens LinkedIn in a new tab)</span>
          </a>
        )}
      </div>

      {positions.length === 0 ? (
        <div className="mt-10 rounded-[2rem] bg-cream px-8 py-14 text-center">
          <p className="text-xl font-semibold">
            See available jobs on our{" "}
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand"
            >
              <Icon name="linkedin" className="h-5 w-5" />
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
          <p className="mx-auto mt-3 max-w-lg text-black/65">
            We are always keen to hear from skilled people. Get in touch and tell us about yourself.
          </p>
          <div className="mt-8">
            <ButtonLink href="/careers/join-us">Get in Touch</ButtonLink>
          </div>
        </div>
      ) : (
        <ul className="mt-10 space-y-4">
          {positions.map((p) => (
            <li key={p.id}>
              <article className="group flex flex-col gap-6 rounded-3xl bg-white p-6 ring-1 ring-black/10 transition hover:ring-brand hover:shadow-[0_30px_60px_-30px_rgba(126,7,0,0.35)] md:flex-row md:items-center md:p-8">
                <span className="hidden h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/30 md:grid">
                  <Icon name="users" className="h-8 w-8" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-2xl font-semibold">{p.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[p.location, p.employmentType].filter(Boolean).map((tag) => (
                      <span key={tag} className="rounded-full bg-brand/10 px-3 py-1 text-sm font-medium text-brand">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 line-clamp-2 text-black/65">{p.summary}</p>
                </div>
                <Link
                  href={`/careers/${p.slug}`}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-brand px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-brand-dark"
                  aria-label={`Join our team as ${p.title}`}
                >
                  Join Our Team
                  <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      )}
      {positions.length > 0 && (
        <p className="mt-8 text-center text-black/65">
          Don&apos;t see your role?{" "}
          <Link href="/careers/join-us" className="font-semibold text-brand hover:underline">
            See the roles we hire for and apply
          </Link>
        </p>
      )}
    </section>
  );
}
