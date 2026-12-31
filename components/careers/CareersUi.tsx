import Image from "next/image";
import Link from "next/link";
import { photos } from "@/lib/media";

/** Dark banner at the top of position pages, like the reference "We're hiring" header */
export function HiringBanner({ title, label, slanted = false }: { title: string; label: string; slanted?: boolean }) {
  return (
    <section
      className="hero-gradient relative overflow-hidden text-white"
      style={slanted ? { clipPath: "polygon(0 0, 100% 0, 100% 78%, 0 100%)" } : undefined}
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={photos.teamPlanning.src} alt="" fill preload sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,0,0,0.9)_0%,rgba(30,2,0,0.84)_50%,rgba(126,7,0,0.62)_100%)]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:36px_36px]"
        aria-hidden="true"
      />
      <p
        className="pointer-events-none absolute -right-4 top-6 select-none text-right text-6xl font-bold uppercase leading-none text-white/[0.07] md:text-9xl"
        aria-hidden="true"
      >
        We&apos;re
        <br />
        hiring.
      </p>
      <div className={`relative mx-auto max-w-7xl px-5 sm:px-8 ${slanted ? "pb-36 pt-20 text-center md:pb-44 md:pt-24" : "py-20 md:py-28"}`}>
        <p className="eyebrow text-[#ff8a80]!">{label}</p>
        <h1 className={`mt-4 text-4xl font-semibold leading-tight md:text-6xl ${slanted ? "mx-auto max-w-3xl" : "uppercase tracking-wide"}`}>
          {title}
        </h1>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-[#f7eeec]">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-5 py-4 text-sm sm:px-8">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span className="text-black/30">/</span>}
            {item.href ? (
              <Link href={item.href} className="font-medium text-black hover:text-brand">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium uppercase text-brand">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function BannerSkeleton() {
  return (
    <div aria-busy="true">
      <div className="hero-gradient h-72 md:h-80" />
      <div className="mx-auto max-w-4xl space-y-4 px-5 py-16 sm:px-8">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-black/10" />
        <div className="h-4 w-full animate-pulse rounded bg-black/5" />
        <div className="h-4 w-5/6 animate-pulse rounded bg-black/5" />
      </div>
    </div>
  );
}
