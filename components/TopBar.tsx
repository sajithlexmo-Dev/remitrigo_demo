import { site } from "@/lib/site";
import { Icon } from "./Icon";

/** Thin contact strip above the header (wide screens only), as on most corporate sites */
export function TopBar() {
  return (
    <div className="hidden bg-charcoal text-[13px] text-white/70 md:block">
      <div className="mx-auto flex h-11 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <p className="flex items-center gap-2">
          <Icon name="map" className="h-4 w-4 text-brand-soft" />
          Supporting builders and tradies in every state and territory
        </p>
        <ul className="flex items-center divide-x divide-white/15">
          <li className="pr-5">
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
              <Icon name="mail" className="h-4 w-4 text-brand-soft" />
              {site.email}
            </a>
          </li>
          <li className="px-5">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 transition-colors hover:text-white">
              <Icon name="phone" className="h-4 w-4 text-brand-soft" />
              {site.phone}
            </a>
          </li>
          <li className="pl-5">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="grid h-7 w-7 place-items-center rounded bg-white/10 transition-colors hover:bg-brand hover:text-white"
            >
              <Icon name="linkedin" className="h-3.5 w-3.5" />
              <span className="sr-only">Remitrigo on LinkedIn (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
