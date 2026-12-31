"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/lib/site";
import { Icon } from "./Icon";

/** Header that knows the current page (highlights the active link). Render inside <Suspense>. */
export function Header() {
  return <HeaderView pathname={usePathname()} />;
}

/** Suspense fallback: same header without an active link, for pages whose URL is only known at request time */
export function HeaderFallback() {
  return <HeaderView pathname="" />;
}

function HeaderView({ pathname }: { pathname: string }) {
  // Remember which page the menu was opened on, so it closes after navigating
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white transition-shadow duration-300 ${
        scrolled ? "border-black/10 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.25)]" : "border-black/5"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Remitrigo home" className="shrink-0">
          <Image src="/logo.png" alt="Remitrigo" width={860} height={388} preload className="h-12 w-auto sm:h-14" />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-center gap-9">
            {navLinks.map((link) => (
              <li key={link.href} className="h-full">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`group relative flex h-full items-center text-[15px] font-medium transition-colors hover:text-brand ${
                    isActive(link.href) ? "text-brand" : "text-black"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-px h-[3px] origin-left bg-brand transition-transform duration-300 ${
                      isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-6">
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="group hidden items-center gap-3 xl:flex"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
              <Icon name="phone" className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-black/55">Talk to our team</span>
              <span className="block font-semibold">{site.phone}</span>
            </span>
          </a>
          <Link
            href="/contact"
            className="hidden rounded-md bg-brand px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-charcoal sm:inline-block"
          >
            Get in Touch
          </Link>
          <button
            type="button"
            onClick={() => setOpenOn(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-11 w-11 place-items-center rounded-md bg-charcoal text-white lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${open ? "translate-y-1.5 rotate-45" : ""}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-5 bg-current transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        inert={!open}
        className={`grid bg-white transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr] border-t border-black/5 opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="mx-auto max-w-7xl divide-y divide-black/5 px-5 py-2 sm:px-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-3.5 text-base font-medium ${
                    isActive(link.href) ? "text-brand" : "text-black"
                  }`}
                >
                  {link.label}
                  <Icon name="arrow" className="h-4 w-4 opacity-40" />
                </Link>
              </li>
            ))}
            <li className="space-y-3 py-4">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 font-semibold">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-brand/10 text-brand">
                  <Icon name="phone" className="h-5 w-5" />
                </span>
                {site.phone}
              </a>
              <Link
                href="/contact"
                className="block rounded-md bg-brand px-6 py-3.5 text-center text-[13px] font-semibold uppercase tracking-[0.14em] text-white sm:hidden"
              >
                Get in Touch
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
