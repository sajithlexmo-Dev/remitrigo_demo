import type { Metadata } from "next";
import Image from "next/image";
import { Icon } from "@/components/Icon";
import { CtaBanner, PageHero, SectionHeading } from "@/components/Sections";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "About",
  description:
    "Remitrigo Pvt Ltd is a professional services business supporting builders and tradies across Australia.",
};

const areas = [
  { icon: "calculator" as const, name: "Estimating" },
  { icon: "file" as const, name: "Contracts" },
  { icon: "clipboard" as const, name: "Projects" },
  { icon: "megaphone" as const, name: "Marketing" },
  { icon: "chart" as const, name: "Finance" },
];

const beliefs = [
  {
    icon: "users" as const,
    title: "Good businesses deserve good support.",
    text: "You should not have to do everything yourself.",
  },
  {
    icon: "clipboard" as const,
    title: "Work should be done properly.",
    text: "Accurate, on time, and without drama.",
  },
  {
    icon: "chat" as const,
    title: "Communication matters.",
    text: "You will always know what is happening.",
  },
  {
    icon: "heart" as const,
    title: "Relationships last.",
    text: "We want to be the team you rely on for the long run.",
  },
];

const states = [
  { code: "NSW", name: "New South Wales" },
  { code: "VIC", name: "Victoria" },
  { code: "QLD", name: "Queensland" },
  { code: "SA", name: "South Australia" },
  { code: "WA", name: "Western Australia" },
  { code: "TAS", name: "Tasmania" },
  { code: "NT", name: "Northern Territory" },
  { code: "ACT", name: "Australian Capital Territory" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We help builders and tradies get more done."
        intro="A professional services business supporting the Australian building industry."
        image={photos.siteChat}
      />
      <WhoWeAre />
      <Beliefs />
      <WhereWeWork />
      <CtaBanner title="Want to know more?" text="Talk to us about your business and where you need a hand." />
    </>
  );
}

function WhoWeAre() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div data-reveal="left">
          <SectionHeading eyebrow="Who we are" title="Support for Australian builders and tradies." />
          <p className="mt-6 text-lg leading-relaxed text-black/65">
            Remitrigo Pvt Ltd is a professional services business supporting builders and tradies across
            Australia.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-black/65">
            We provide skilled professionals who handle the behind-the-scenes work of a building business:
            estimating, contracts, projects, marketing and finance.
          </p>
          <blockquote className="mt-8 border-l-4 border-brand bg-mist px-6 py-5 text-xl font-medium leading-snug">
            Our aim is simple. Free up your time, lift your workload and help your business grow.
          </blockquote>
        </div>
        <TeamVisual />
      </div>
    </section>
  );
}

/** Teamwork photo with the five work areas on a card across its lower edge */
function TeamVisual() {
  return (
    <div data-reveal="right" className="mx-auto w-full max-w-xl">
      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
        <Image
          src={photos.teamMeeting.src}
          alt={photos.teamMeeting.alt}
          fill
          sizes="(min-width: 1024px) 580px, 90vw"
          className="object-cover"
        />
      </div>
      <div className="relative mx-3 -mt-20 overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.4)] ring-1 ring-black/5 sm:mx-6">
        <h3 className="bg-brand px-6 py-3.5 text-center text-lg font-semibold text-white">What we cover</h3>
        <ul className="flex flex-wrap justify-center gap-y-6 px-3 py-6">
          {areas.map((area) => (
            <li key={area.name} className="group flex w-1/3 flex-col items-center gap-3 text-center sm:w-1/5">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon name={area.icon} className="h-7 w-7" />
              </span>
              <span className="text-[15px] font-semibold">{area.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Beliefs() {
  return (
    <section className="bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal>
          <SectionHeading eyebrow="What we believe" title="How we work with you." align="center" />
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {beliefs.map((b, i) => (
            <li
              key={b.title}
              data-reveal
              style={{ "--d": i } as React.CSSProperties}
              className="group relative overflow-hidden rounded-lg border-b-4 border-transparent bg-white p-8 shadow-[0_20px_40px_-28px_rgba(0,0,0,0.35)] transition-colors duration-300 hover:border-brand"
            >
              <span className="absolute right-6 top-5 text-4xl font-semibold text-black/[0.06]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="grid h-14 w-14 place-items-center rounded-md bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon name={b.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-6 text-lg font-semibold leading-snug">{b.title}</h3>
              <p className="mt-2 leading-relaxed text-black/65">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function WhereWeWork() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-2" data-reveal>
          <SectionHeading eyebrow="Where we work" title="Australia-wide." />
          <p className="text-lg leading-relaxed text-black/65">
            We support builders and tradies in every state and territory across Australia: NSW, VIC, QLD,
            SA, WA, TAS, NT and ACT.
          </p>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {states.map((s, i) => (
            <li key={s.code} data-reveal style={{ "--d": i } as React.CSSProperties} className="group">
              <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-gradient-to-b from-[#fdf3f2] to-cream p-5 transition duration-300 group-hover:shadow-[0_28px_50px_-24px_rgba(126,7,0,0.6)] motion-safe:group-hover:-translate-y-1.5 sm:p-7">
                {/* On hover, brand red rises from the bottom of the card, as on How It Works */}
                <span
                  className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-b from-brand to-brand-dark transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
                  aria-hidden="true"
                />
                <span className="relative grid h-11 w-11 place-items-center rounded-xl border border-black/10 bg-white text-brand shadow-sm">
                  <Icon name="map" className="h-6 w-6" />
                </span>
                <span className="relative mt-8 text-4xl font-semibold leading-none tracking-tight text-brand transition-colors duration-300 group-hover:text-white sm:text-5xl">
                  {s.code}
                </span>
                <span className="relative mt-3 leading-snug text-black/65 transition-colors duration-300 group-hover:text-white/85">
                  {s.name}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
