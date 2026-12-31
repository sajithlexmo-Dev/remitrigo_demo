import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ApplicationForm } from "@/components/careers/ApplicationForm";
import { BannerSkeleton, HiringBanner } from "@/components/careers/CareersUi";
import { getOpenPosition, getOpenPositions } from "@/lib/careers/data";

export async function generateMetadata({ params }: PageProps<"/careers/[slug]/apply">): Promise<Metadata> {
  const position = await getOpenPosition((await params).slug);
  return { title: position ? `Apply: ${position.title}` : "Apply", robots: { index: false } };
}

export default function ApplyPage({ params }: PageProps<"/careers/[slug]/apply">) {
  return (
    <Suspense fallback={<BannerSkeleton />}>
      <Apply params={params} />
    </Suspense>
  );
}

async function Apply({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [position, open] = await Promise.all([getOpenPosition(slug), getOpenPositions()]);
  if (!position) notFound();

  return (
    <>
      <HiringBanner title="Fill out the job application form" label={position.title} slanted />

      <section className="relative -mt-16 overflow-hidden px-5 pb-20 sm:px-8 md:-mt-24">
        {/* Soft flowing lines in the background, as in the reference */}
        <svg
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-1/4 h-[420px] w-full text-brand/[0.06]"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M0 ${200 + i * 6}C360 ${40 + i * 14} 620 ${380 - i * 10} 980 ${180 + i * 4}S1300 ${60 + i * 12} 1440 ${160 + i * 8}`} />
          ))}
        </svg>
        <div className="relative mx-auto max-w-2xl rounded-[2rem] bg-white p-6 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.25)] ring-1 ring-black/5 sm:p-10">
          <ApplicationForm positions={open.map((p) => ({ id: p.id, title: p.title }))} selectedId={position.id} />
        </div>
      </section>
    </>
  );
}
