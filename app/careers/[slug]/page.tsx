import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BannerSkeleton, Breadcrumbs, HiringBanner } from "@/components/careers/CareersUi";
import { Icon } from "@/components/Icon";
import { getOpenPosition } from "@/lib/careers/data";

export async function generateMetadata({ params }: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const position = await getOpenPosition((await params).slug);
  return position
    ? { title: `${position.title} | Careers`, description: position.summary.slice(0, 160) }
    : { title: "Position not found" };
}

export default function PositionPage({ params }: PageProps<"/careers/[slug]">) {
  return (
    <Suspense fallback={<BannerSkeleton />}>
      <PositionDetails params={params} />
    </Suspense>
  );
}

async function PositionDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const position = await getOpenPosition(slug);
  if (!position) notFound();

  const sections: { heading: string; body: React.ReactNode; show: boolean }[] = [
    {
      heading: "Job Description",
      show: Boolean(position.summary),
      body: <p className="whitespace-pre-line">{position.summary}</p>,
    },
    { heading: "Key Responsibilities", show: position.responsibilities.length > 0, body: <Bullets items={position.responsibilities} /> },
    { heading: "Requirements", show: position.requirements.length > 0, body: <Bullets items={position.requirements} /> },
    {
      heading: "Qualifications",
      show: Boolean(position.qualifications),
      body: <p className="whitespace-pre-line">{position.qualifications}</p>,
    },
    { heading: "What We Offer", show: position.offer.length > 0, body: <Bullets items={position.offer} /> },
  ];

  return (
    <>
      <HiringBanner title={position.title} label="We're hiring" />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/careers", label: "Careers" }, { label: position.title }]} />

      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-20">
        {(position.location || position.employmentType) && (
          <div className="mb-10 flex flex-wrap gap-2">
            {[position.location, position.employmentType].filter(Boolean).map((tag) => (
              <span key={tag} className="rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="divide-y divide-black/10">
          {sections
            .filter((s) => s.show)
            .map((s) => (
              <section key={s.heading} className="py-9 first:pt-0">
                <h2 className="text-2xl font-semibold md:text-3xl">{s.heading}</h2>
                <div className="mt-4 text-[17px] leading-relaxed text-black/70">{s.body}</div>
              </section>
            ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-black/10 pt-10">
          <Link
            href={`/careers/${position.slug}/apply`}
            className="group inline-flex items-center gap-2 rounded-md bg-brand px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-brand-dark"
          >
            Apply for job
            <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link href="/careers#open-positions" className="font-semibold text-black/60 hover:text-brand">
            See all positions
          </Link>
        </div>
      </div>
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
