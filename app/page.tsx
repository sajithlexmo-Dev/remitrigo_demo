import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/HeroVideo";
import { Icon } from "@/components/Icon";
import { CountUp, RotatingWords } from "@/components/Motion";
import {
  ButtonLink,
  CtaBanner,
  SectionHeading,
  ServicesGrid,
  WhyUs,
} from "@/components/Sections";
import { heroVideo, photos } from "@/lib/media";
import { promises, services } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceBar />
      <Intro />
      <section className="bg-mist py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end" data-reveal>
            <SectionHeading
              eyebrow="Our services"
              title="Office support for every part of your business."
              intro="Skilled professionals across five key areas, working as an extension of your team."
            />
            <div className="shrink-0">
              <ButtonLink href="/services" variant="dark">
                All Services
              </ButtonLink>
            </div>
          </div>
          <div className="mt-14">
            <ServicesGrid />
          </div>
        </div>
      </section>
      <Stats />
      <WhyUs />
      <CtaBanner />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      {/* Building-site footage: poster photo first, video fades in over it on desktop */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={heroVideo.poster.src}
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <HeroVideo src={heroVideo.src} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(0,0,0,0.92)_0%,rgba(8,1,0,0.85)_40%,rgba(40,2,0,0.55)_75%,rgba(77,4,0,0.35)_100%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-40 pt-20 sm:px-8 md:pb-52 md:pt-28 lg:pb-60">
        <div className="max-w-3xl">
          <p className="eyebrow animate-rise text-brand-soft!">Remitrigo Pvt Ltd · Australia-wide</p>
          <h1 className="animate-rise mt-6 text-4xl font-semibold leading-[1.08] tracking-tight [--d:1] sm:text-5xl lg:text-[4.25rem]">
            The office team your build business needs.
          </h1>
          <p className="animate-rise mt-6 text-xl font-medium text-white/90 [--d:2] sm:text-2xl">
            Bring on skilled{" "}
            <span className="text-brand-soft">
              <RotatingWords
                words={["estimators.", "contract admins.", "marketers.", "project managers.", "bookkeepers."]}
              />
            </span>
          </p>
          <p className="animate-rise mt-5 max-w-xl text-lg leading-relaxed text-white/75 [--d:3]">
            Remitrigo Pvt Ltd provides skilled professionals to builders and tradies across Australia, so you
            can stay on the tools and on the job.
          </p>
          <div className="animate-rise mt-10 flex flex-wrap gap-4 [--d:4]">
            <ButtonLink href="/contact">Get in Touch</ButtonLink>
            <ButtonLink href="/services" variant="outline">
              Our Services
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** White bar of the five services, overlapping the bottom of the hero */
function ServiceBar() {
  return (
    <section aria-label="What we provide" className="relative z-10 mx-auto -mt-24 max-w-7xl px-5 sm:px-8 md:-mt-28">
      <ul className="grid overflow-hidden rounded-lg bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)] ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((s, i) => (
          <li
            key={s.id}
            className={`group relative border-black/10 max-lg:border-b lg:border-r lg:last:border-r-0 sm:max-lg:odd:border-r ${
              i === services.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""
            }`}
          >
            <span
              className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
              aria-hidden="true"
            />
            <Link href={`/services#${s.id}`} className="flex h-full items-start gap-4 px-6 py-7 lg:flex-col lg:gap-5 lg:py-9">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-semibold leading-snug transition-colors group-hover:text-brand">{s.title}</span>
                <span className="mt-1 block text-sm text-black/55">{s.role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Intro() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div data-reveal="left">
          <PhotoPair />
        </div>
        <div data-reveal="right">
          <SectionHeading eyebrow="Who we are" title="Built for the building industry." />
          <p className="mt-6 text-lg leading-relaxed text-black/65">
            Running a build or trade business is a lot. Quotes, contracts, projects, marketing, books. It piles
            up fast.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-black/65">
            Remitrigo Pvt Ltd gives you trained professionals who take that load off your plate. They work as
            part of your team, understand how the industry runs, and get on with it.
          </p>
          <ul className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {promises.map((p) => (
              <li key={p} className="flex items-start gap-3 font-medium">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-white">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink href="/about">More About Us</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/** On site and in the office: two photos, with a brand badge across the corner */
function PhotoPair() {
  return (
    <div className="relative mx-auto w-full max-w-xl pb-14 pr-10" aria-hidden="true">
      <div className="absolute -left-4 -top-4 h-32 w-32 border-l-4 border-t-4 border-brand" />
      <div className="relative aspect-[4/5] w-[78%] overflow-hidden rounded-lg">
        <Image src={photos.plansOnSite.src} alt="" fill sizes="(min-width: 1024px) 440px, 78vw" className="object-cover" />
      </div>
      <div className="absolute bottom-0 right-0 aspect-[4/5] w-[52%] overflow-hidden rounded-lg border-8 border-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.4)]">
        <Image src={photos.teamDesk.src} alt="" fill sizes="(min-width: 1024px) 300px, 52vw" className="object-cover" />
      </div>
      <div className="absolute left-[52%] top-[12%] -translate-x-1/2 bg-brand px-6 py-5 text-white shadow-xl">
        <p className="text-5xl font-semibold leading-none">5</p>
        <p className="mt-2 text-sm leading-snug text-white/85">
          Specialist
          <br />
          service areas
        </p>
      </div>
    </div>
  );
}

const stats = [
  { value: 5, suffix: "", label: "Specialist service areas", icon: "sliders" },
  { value: 8, suffix: "", label: "States and territories covered", icon: "map" },
  { value: 4, suffix: "", label: "Simple steps to get started", icon: "clipboard" },
  { value: 100, suffix: "%", label: "Focused on builders and tradies", icon: "hardhat" },
] as const;

/** Count-up figures on a brand band */
function Stats() {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div className="pattern-hatch pointer-events-none absolute inset-0" aria-hidden="true" />
      <dl className="relative mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            data-reveal
            style={{ "--d": i } as React.CSSProperties}
            className={`flex items-center gap-5 border-white/15 py-10 md:py-14 lg:px-8 lg:first:pl-0 ${
              i < 3 ? "lg:border-r" : ""
            } ${i % 2 === 0 ? "max-lg:border-r max-lg:pr-4" : "max-lg:pl-5"} ${i < 2 ? "max-lg:border-b" : ""}`}
          >
            <Icon name={s.icon} className="hidden h-11 w-11 shrink-0 text-white/40 md:block" />
            <div className="flex flex-col">
              <dt className="order-2 mt-1 text-sm text-white/75">{s.label}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-tight md:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
