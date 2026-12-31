import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { ButtonLink, CtaBanner, PageHero, SectionHeading } from "@/components/Sections";
import { photos } from "@/lib/media";
import { steps } from "@/lib/site";

export const metadata: Metadata = {
  title: "How It Works",
  description: "No complicated process. Here is how working with Remitrigo Pvt Ltd works.",
};

const faqs = [
  {
    q: "Who do you work with?",
    a: "Builders and tradies of all sizes, in every state and territory across Australia.",
  },
  {
    q: "What kind of support do you offer?",
    a: "Estimating, contract administration, marketing, project management, and accounting and bookkeeping.",
  },
  {
    q: "Do I need to change how I work?",
    a: "No. Our professionals adapt to your systems and processes.",
  },
  {
    q: "How do we get started?",
    a: "Get in touch. Tell us what you need and we will take it from there.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="Simple from start to finish."
        intro="No complicated process. Here is how it works."
        image={photos.plansOnSite}
      />
      <Steps />
      <Questions />
      <CtaBanner title="Ready when you are." text="Tell us what you need and we will take it from there." />
    </>
  );
}

function Steps() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative" data-reveal>
          <span
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/4 select-none text-[clamp(5rem,17vw,13rem)] font-bold uppercase leading-none text-black/[0.04]"
            aria-hidden="true"
          >
            Process
          </span>
          <div className="relative">
            <SectionHeading eyebrow="Our process" title="Four steps to a stronger team." align="center" />
          </div>
        </div>
        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              style={{ "--d": i } as React.CSSProperties}
              className="group relative flex flex-col items-center"
            >
              {/* Dashed line to the next step; the white ring around each number leaves a gap in it */}
              {i < steps.length - 1 && (
                <span
                  className="absolute left-1/2 top-12 hidden w-[calc(100%+2rem)] border-t-2 border-dashed border-brand/25 lg:block"
                  aria-hidden="true"
                />
              )}
              <span className="relative grid h-24 w-24 place-items-center rounded-full border-8 border-white bg-brand bg-clip-padding text-2xl font-semibold text-white shadow-[0_14px_28px_-12px_rgba(126,7,0,0.45)] transition duration-300 group-hover:bg-charcoal motion-safe:group-hover:scale-110">
                {i + 1}
              </span>
              <div className="relative mt-4 flex w-full flex-1 flex-col items-center overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-b from-[#fdf3f2] to-cream px-7 pb-9 pt-8 text-center transition duration-300 group-hover:shadow-[0_28px_50px_-24px_rgba(126,7,0,0.6)] motion-safe:group-hover:-translate-y-1.5">
                {/* On hover, brand red rises from the bottom of the card */}
                <span
                  className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-b from-brand to-brand-dark transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
                  aria-hidden="true"
                />
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl border border-black/10 bg-white text-brand shadow-sm">
                  <Icon name={step.icon} className="h-7 w-7" />
                </span>
                <h3 className="relative mt-5 text-xl font-semibold leading-snug transition-colors duration-300 group-hover:text-white">{step.title}</h3>
                <p className="relative mt-3 leading-relaxed text-black/65 transition-colors duration-300 group-hover:text-white/85">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="px-3 pb-20 sm:px-5 md:pb-28">
      <div className="mx-auto max-w-[87.5rem] rounded-[2rem] bg-black bg-[radial-gradient(circle_at_5%_10%,#4d0400_0%,transparent_45%)] px-5 py-16 text-white sm:px-10 md:py-24 xl:px-[5.75rem]">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal="left">
            <SectionHeading eyebrow="Common questions" title="Questions builders ask us." tone="dark" />
            <div className="mt-10">
              <ButtonLink href="/contact">Get in Touch</ButtonLink>
            </div>
          </div>
          <div className="space-y-4 lg:col-span-7">
            {faqs.map((faq, i) => (
              <details
                key={faq.q}
                data-reveal
                style={{ "--d": i } as React.CSSProperties}
                className="group rounded-2xl border border-white/10 bg-white/5 transition-colors open:bg-white/10 hover:border-white/25"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="px-6 pb-6 pr-16 leading-relaxed text-white/75">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
