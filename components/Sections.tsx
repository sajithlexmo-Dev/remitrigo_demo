import Image from "next/image";
import Link from "next/link";
import { photos, type Photo } from "@/lib/media";
import { reasons, services, site } from "@/lib/site";
import { Icon } from "./Icon";

const tel = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "dark" | "light" | "outline";
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    dark: "bg-charcoal text-white hover:bg-brand",
    light: "bg-white text-black hover:bg-charcoal hover:text-white",
    outline: "border border-white/50 text-white hover:border-white hover:bg-white hover:text-black",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 rounded-md px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${styles}`}
    >
      {children}
      <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/** Eyebrow, heading and optional intro, as used at the top of every section */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  id,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${center ? "eyebrow-center" : ""} ${tone === "dark" ? "text-brand-soft!" : ""}`}>{eyebrow}</p>
      <Heading id={id} className="mt-4 text-3xl font-semibold leading-[1.15] tracking-tight md:text-[2.75rem]">
        {title}
      </Heading>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${tone === "dark" ? "text-white/70" : "text-black/65"}`}>{intro}</p>
      )}
    </div>
  );
}

/** "Call us" block: phone icon, label and number */
export function CallBlock({ tone = "light", label }: { tone?: "light" | "dark"; label: string }) {
  const dark = tone === "dark";
  return (
    <a href={tel(site.phone)} className="group inline-flex items-center gap-4">
      <span
        className={`grid h-14 w-14 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
          dark ? "bg-white/10 text-white group-hover:bg-white group-hover:text-brand" : "bg-brand/10 text-brand group-hover:bg-brand group-hover:text-white"
        }`}
      >
        <Icon name="phone" className="h-6 w-6" />
      </span>
      <span>
        <span className={`block text-sm ${dark ? "text-white/60" : "text-black/55"}`}>{label}</span>
        <span className={`block text-xl font-semibold ${dark ? "text-white" : "text-black"}`}>{site.phone}</span>
      </span>
    </a>
  );
}

/** Photo banner at the top of inner pages, with a breadcrumb trail */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumb,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Background photo, shaded so the text always reads */
  image?: Photo;
  /** Label for this page in the breadcrumb (defaults to the eyebrow) */
  crumb?: string;
}) {
  return (
    <section className="hero-gradient relative overflow-hidden text-white">
      {image && (
        <div className="absolute inset-0" aria-hidden="true">
          <Image src={image.src} alt="" fill preload sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,0,0,0.9)_0%,rgba(10,1,0,0.82)_45%,rgba(77,4,0,0.55)_100%)]" />
        </div>
      )}
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 md:pb-20 md:pt-28">
        <p className="eyebrow animate-rise text-brand-soft!">{eyebrow}</p>
        <h1 className="animate-rise mt-5 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight [--d:1] md:text-6xl">
          {title}
        </h1>
        {intro && <p className="animate-rise mt-6 max-w-2xl text-lg text-white/75 [--d:2]">{intro}</p>}
        <nav aria-label="Breadcrumb" className="animate-rise mt-10 [--d:3]">
          <ol className="inline-flex items-center gap-3 rounded-md border border-white/15 bg-black/30 px-4 py-2.5 text-sm">
            <li>
              <Link href="/" className="text-white/70 transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-brand-soft">
              /
            </li>
            <li aria-current="page" className="font-medium text-white">
              {crumb ?? eyebrow}
            </li>
          </ol>
        </nav>
      </div>
      <div className="relative h-1.5 bg-gradient-to-r from-brand via-brand-light to-brand-dark" aria-hidden="true" />
    </section>
  );
}

/**
 * Photo cards for the five services. On wide screens they stand side by side and the one being
 * pointed at (or focused) opens to show what it covers; the first is open to begin with.
 * On smaller screens every card is open. The opening is done in globals.css (.service-cards).
 */
export function ServicesGrid() {
  return (
    <ul className="service-cards grid gap-4 md:grid-cols-2">
      {services.map((s, i) => (
        <li
          key={s.id}
          data-reveal
          style={{ "--d": i } as React.CSSProperties}
          className="relative flex min-h-[27rem] flex-col justify-between gap-16 overflow-hidden rounded-lg bg-charcoal p-6 text-white max-xl:md:last:col-span-2 xl:min-h-[35rem]"
        >
          <Image
            src={photos[s.photo].src}
            alt=""
            fill
            sizes="(min-width: 1280px) 840px, (min-width: 768px) 60vw, 100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.72)_45%,rgba(0,0,0,0.15)_100%)]"
            aria-hidden="true"
          />
          <div
            className="service-tint absolute inset-0 bg-[linear-gradient(to_top,#4d0400_0%,rgba(77,4,0,0.88)_50%,rgba(77,4,0,0.1)_100%)]"
            aria-hidden="true"
          />

          <span className="relative grid h-14 w-14 place-items-center rounded-md bg-brand">
            <Icon name={s.icon} className="h-7 w-7" />
          </span>
          <div className="relative">
            <h3 className="text-2xl font-semibold leading-tight xl:text-xl">
              <Link href={`/services#${s.id}`} className="after:absolute after:-inset-6 after:content-['']">
                {s.title}
              </Link>
            </h3>
            <div className="service-details">
              <div>
                <p className="pt-3 text-lg leading-relaxed text-white/85">{s.text}</p>
                <ul className="mt-5 grid gap-2.5 border-t border-white/25 pt-5">
                  {s.helps.map((help) => (
                    <li key={help.text} className="flex items-start gap-3">
                      <Icon name={help.icon} className="mt-0.5 h-5 w-5 shrink-0 text-brand-soft" />
                      {help.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" data-reveal="left">
          <SectionHeading eyebrow="Why Remitrigo" title="Why builders and tradies work with us." tone="dark" />
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src={photos.frameWorker.src}
              alt={photos.frameWorker.alt}
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 bg-brand px-6 py-5">
              <p className="text-4xl font-semibold leading-none">100%</p>
              <p className="mt-1.5 text-sm text-white/80">Focused on builders and tradies</p>
            </div>
          </div>
        </div>
        <ul className="grid content-start border-t border-white/10 sm:grid-cols-2 lg:col-span-7">
          {reasons.map((r, i) => (
            <li
              key={r.title}
              data-reveal
              style={{ "--d": i } as React.CSSProperties}
              className={`group flex gap-5 border-b border-white/10 py-8 sm:pr-8 sm:[&:nth-child(even)]:border-l sm:[&:nth-child(even)]:pl-8 ${
                i === reasons.length - 1 ? "sm:col-span-2 sm:border-l-0! sm:pl-0!" : ""
              }`}
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-md bg-white/5 text-brand-soft ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon name={r.icon} className="h-7 w-7" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{r.title}</h3>
                <p className="mt-1.5 leading-relaxed text-white/65">{r.text}</p>
              </div>
            </li>
          ))}
          <li className="pt-10 sm:col-span-2" data-reveal>
            <ButtonLink href="/contact">Get in Touch</ButtonLink>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function CtaBanner({
  title = "Let's take the pressure off.",
  text = "Tell us what is slowing your business down. We will tell you how we can help.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={photos.framingNewHome.src} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(126,7,0,0.96)_0%,rgba(110,6,0,0.92)_55%,rgba(77,4,0,0.8)_100%)]" />
      </div>
      <div
        data-reveal
        className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1fr_auto]"
      >
        <div>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-[2.75rem]">{title}</h2>
          {text && <p className="mt-4 max-w-2xl text-lg text-white/80">{text}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-8">
          <CallBlock tone="dark" label="Talk to our team" />
          <ButtonLink href="/contact" variant="light">
            Get in Touch
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
