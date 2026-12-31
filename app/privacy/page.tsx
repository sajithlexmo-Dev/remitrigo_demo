import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/Sections";
import { RETENTION_MONTHS } from "@/lib/careers/retention";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `What personal information ${site.name} collects through this website, why, and your choices.`,
};

// Describes what this site really does. Update it (and the date) when that changes, for example
// if you add analytics, a booking tool, a new form field or a different email provider.
const lastUpdated = "29 December 2026";

const emailLink = (
  <a href={`mailto:${site.email}`} className="font-semibold text-brand underline">
    {site.email}
  </a>
);

const sections: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "Who we are",
    body: (
      <p>
        This website is run by {site.name}, {site.address}, Sri Lanka. &quot;We&quot; and &quot;us&quot; mean{" "}
        {site.name}. If you have a question about your information, email {emailLink}.
      </p>
    ),
  },
  {
    heading: "What we collect",
    body: (
      <>
        <p>We collect what you choose to send us:</p>
        <ul>
          <li>
            <strong>Contact form:</strong> your first and last name, email, subject and message.
          </li>
          <li>
            <strong>Job applications:</strong> your name, email, phone number, the role you want, your CV and anything
            you write in your message. Our general application form also asks for your city and country and your years
            of experience.
          </li>
        </ul>
        <p>
          Please leave out sensitive details we don&apos;t need, such as health information, religion, ID numbers or
          bank details.
        </p>
        <p>
          When you send a form, we also use your IP address for a short time to limit spam. Our website host may keep
          standard server logs, which can include IP addresses.
        </p>
      </>
    ),
  },
  {
    heading: "How we use it",
    body: (
      <>
        <ul>
          <li>To answer your enquiry and talk with you about our services.</li>
          <li>To assess your job application and contact you about it.</li>
          <li>To keep the website secure and stop spam.</li>
        </ul>
        <p>We do not sell your information.</p>
      </>
    ),
  },
  {
    heading: "Who we share it with",
    body: (
      <>
        <p>Your information is seen by the people on our team who need it. We also use:</p>
        <ul>
          <li>
            <strong>Resend</strong>, which delivers the emails our forms send, including any CV you attach.
          </li>
          <li>
            <strong>Our website hosting and email providers</strong>, which store information for us.
          </li>
        </ul>
        <p>We do not share job applications or CVs with our clients.</p>
        <p>We may also share information if the law requires it.</p>
      </>
    ),
  },
  {
    heading: "Where it is kept",
    body: (
      <p>
        Our team is in Sri Lanka, so information you send from Australia or elsewhere will be handled there. Our service
        providers may also store or process it in other countries, including the United States.
      </p>
    ),
  },
  {
    heading: "How long we keep it",
    body: (
      <p>
        We keep enquiries for as long as we need them to help you and to keep proper business records. We keep job
        applications and CVs for up to {RETENTION_MONTHS} months after we receive them, so we can consider you for current and future
        openings. After that, we delete them. You can ask us to delete yours sooner.
      </p>
    ),
  },
  {
    heading: "How we protect it",
    body: (
      <p>
        Job applications and CVs submitted here can only be opened from the website by signing in to a
        password-protected area. No website or email system is completely secure, so we can&apos;t promise that
        information will never be accessed without permission.
      </p>
    ),
  },
  {
    heading: "Cookies and other websites",
    body: (
      <>
        <p>
          We don&apos;t use advertising or analytics cookies. The only cookie this website sets is for our own staff,
          when they sign in.
        </p>
        <p>
          The background video on our home page is loaded from Pexels, which receives your IP address and basic browser
          details when it plays. We also link to other websites, such as LinkedIn, which have their own privacy
          policies.
        </p>
      </>
    ),
  },
  {
    heading: "Your choices",
    body: (
      <>
        <p>
          You can ask us for a copy of the information we hold about you, or ask us to correct or delete it. Email{" "}
          {emailLink}. We may need to check who you are first. Sometimes the law requires us to keep certain records; if
          so, we will tell you.
        </p>
        <p>
          If you are unhappy with how we have handled your information, please tell us first so we can try to fix it.
          You can also contact the privacy regulator where you live. In Australia that is the Office of the Australian
          Information Commissioner, and in Sri Lanka it is the Data Protection Authority.
        </p>
      </>
    ),
  },
  {
    heading: "Changes to this policy",
    body: <p>If we change this policy, we will post the new version here and update the date at the top.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy policy"
        intro="What we collect through this website, why we collect it, and the choices you have."
      />
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-20">
        <p className="text-sm text-black/60">Last updated: {lastUpdated}</p>
        <div className="mt-6 divide-y divide-black/10">
          {sections.map((s) => (
            <section key={s.heading} className="py-9">
              <h2 className="text-2xl font-semibold md:text-3xl">{s.heading}</h2>
              <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-black/70 [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-black [&_ul]:list-disc [&_ul]:space-y-2.5 [&_ul]:pl-5 [&_ul]:marker:text-brand">
                {s.body}
              </div>
            </section>
          ))}
        </div>
        <p className="border-t border-black/10 pt-9">
          <Link href="/contact" className="font-semibold text-brand hover:underline">
            Contact us
          </Link>
        </p>
      </div>
    </>
  );
}
