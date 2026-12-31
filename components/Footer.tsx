import Image from "next/image";
import Link from "next/link";
import { navLinks, services, site } from "@/lib/site";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white/65">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-md bg-white">
              <Image src="/logo-icon.png" alt="" width={212} height={212} className="h-9 w-9" />
            </span>
            <span className="text-xl font-semibold tracking-tight text-white">{site.name}</span>
          </Link>
          <p className="mt-6 max-w-sm leading-relaxed">
            {site.tagline} Estimating, contracts, projects, marketing and finance, handled by people who
            know the industry.
          </p>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-3 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-brand hover:bg-brand"
          >
            <Icon name="linkedin" className="h-4 w-4" />
            Follow us on LinkedIn
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <FooterHeading>Company</FooterHeading>
          <ul className="mt-6 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <FooterLink href={link.href}>{link.label}</FooterLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services" className="lg:col-span-3">
          <FooterHeading>Services</FooterHeading>
          <ul className="mt-6 space-y-3">
            {services.map((s) => (
              <li key={s.id}>
                <FooterLink href={`/services#${s.id}`}>{s.title}</FooterLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <FooterHeading>Get in touch</FooterHeading>
          <ul className="mt-6 space-y-5">
            <ContactLine icon="mail" label="Email">
              <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-white">
                {site.email}
              </a>
            </ContactLine>
            <ContactLine icon="phone" label="Phone">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-white">
                {site.phone}
              </a>
            </ContactLine>
            <ContactLine icon="map" label="Office">
              <address className="not-italic">{site.address}</address>
            </ContactLine>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {site.name}. All rights reserved.{" "}
            <Link href="/privacy" className="whitespace-nowrap underline transition-colors hover:text-white md:ml-3">
              Privacy policy
            </Link>
          </p>
          <p>{site.serviceArea}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="relative pb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white">
      {children}
      <span className="absolute bottom-0 left-0 h-0.5 w-9 bg-brand" aria-hidden="true" />
    </h2>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 transition-colors hover:text-white">
      <Icon name="arrow" className="h-3.5 w-3.5 text-brand-soft transition-transform group-hover:translate-x-0.5" />
      {children}
    </Link>
  );
}

function ContactLine({
  icon,
  label,
  children,
}: {
  icon: "mail" | "phone" | "map";
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-white/5 text-brand-soft ring-1 ring-white/10">
        <Icon name={icon} className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-white/40">{label}</p>
        <div className="mt-1">{children}</div>
      </div>
    </li>
  );
}
