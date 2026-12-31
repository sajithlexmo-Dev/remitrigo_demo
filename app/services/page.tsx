import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import { Icon } from "@/components/Icon";
import { CtaBanner, PageHero } from "@/components/Sections";
import { photos } from "@/lib/media";
import { services, type Service } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Skilled professionals across five key areas, working as an extension of your team: estimating, contract administration, marketing, project management, accounting and bookkeeping.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Support for every part of your business."
        intro="Skilled professionals across five key areas, working as an extension of your team."
        image={photos.framingStreet}
      />
      <div className="bg-mist py-16 md:py-24">
        {/* On large screens the cards stick and stack as you scroll: see .service-stack in globals.css */}
        <div className="service-stack mx-auto flex max-w-7xl flex-col px-5 sm:px-8">
          {services.map((service, i) => (
            <Fragment key={service.id}>
              {/* Link target, and the gap above the card. Outside the card, because a stuck card moves with the page. */}
              <span id={service.id} className="service-anchor mt-6 first:mt-0 lg:mt-10" style={{ "--i": i } as React.CSSProperties} />
              <ServiceCard service={service} index={i} />
            </Fragment>
          ))}
        </div>
      </div>
      <CtaBanner
        title="Not sure what you need?"
        text="Tell us about your business and we will point you in the right direction."
      />
    </>
  );
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const photo = photos[service.photo];
  return (
    <section
      aria-labelledby={`${service.id}-heading`}
      style={{ "--i": index } as React.CSSProperties}
      className="service-stack-card grid overflow-hidden rounded-3xl bg-white shadow-[0_-14px_40px_-22px_rgba(0,0,0,0.35)] ring-1 ring-black/10 lg:min-h-[35rem] xl:min-h-[32rem] lg:grid-cols-[1.25fr_1fr]"
    >
      <div className="flex flex-col justify-center p-6 sm:p-10">
        <p className="flex items-center gap-4 text-lg font-semibold text-brand">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-white">
            <Icon name={service.icon} className="h-6 w-6" />
          </span>
          {service.title}
        </p>
        <h2 id={`${service.id}-heading`} className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
          {service.role}
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-black/65">{service.description}</p>

        <h3 className="mt-6 font-semibold">Helps with</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {service.helps.map((item) => (
            <li
              key={item.text}
              className="group flex items-center gap-3.5 rounded-2xl border border-black/5 bg-gradient-to-b from-[#fdf3f2] to-cream p-3 pr-4"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-black/10 bg-white text-brand shadow-sm transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon name={item.icon} className="h-5 w-5" />
              </span>
              <span className="font-medium leading-snug">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative aspect-[16/10] max-lg:order-first lg:aspect-auto">
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 720px, 95vw" className="object-cover" />
      </div>
    </section>
  );
}
