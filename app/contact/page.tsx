import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHero, SectionHeading } from "@/components/Sections";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us a little about your business. We will get back to you quickly.",
};

const details = [
  { icon: "mail", title: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: "phone", title: "Call us", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { icon: "map", title: "Office", value: site.address },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's talk."
        intro="Tell us a little about your business. We will get back to you quickly."
        image={photos.phoneAndLaptop}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal="left">
            <SectionHeading
              eyebrow="Get in touch"
              title="We work with builders and tradies in every state."
              intro="Send us a message, give us a call or drop us an email. Whatever suits you."
            />
            <ul className="mt-10 border-t border-black/10">
              {details.map((d) => (
                <li key={d.title} className="flex items-start gap-5 border-b border-black/10 py-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-brand text-white">
                    <Icon name={d.icon} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-black/50">{d.title}</h2>
                    {"href" in d ? (
                      <a href={d.href} className="mt-1 block break-words text-lg font-semibold transition-colors hover:text-brand">
                        {d.value}
                      </a>
                    ) : (
                      <p className="mt-1 break-words text-lg font-semibold">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7" data-reveal="right">
            <div className="rounded-lg border-t-4 border-brand bg-white p-7 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.3)] ring-1 ring-black/5 sm:p-12">
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Send us a message</h2>
              <p className="mt-2 text-black/60">Please fill in every field. We will get back to you quickly.</p>
              <div className="mt-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
