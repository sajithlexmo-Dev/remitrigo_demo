"use server";

import { detailsEmail, sendEmail } from "@/lib/email";
import { clientAddress, rateLimit } from "@/lib/rate-limit";

export type ContactState = {
  status: "idle" | "success" | "error" | "send_failed";
  errors?: Partial<Record<"firstName" | "lastName" | "email" | "subject" | "message", string>>;
  values?: Record<string, string>;
  // Changes on every submit so the form re-mounts with the kept values
  attempt?: number;
};

type Enquiry = {
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
};

const limits: Record<keyof Enquiry, number> = {
  firstName: 80,
  lastName: 80,
  email: 200,
  subject: 150,
  message: 5000,
};

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Bots fill every field, including this hidden one. Pretend it worked and send nothing.
  if (String(formData.get("company_website") ?? "")) {
    return { status: "success" };
  }

  const get = (key: keyof Enquiry) =>
    String(formData.get(key) ?? "").trim().slice(0, limits[key]);
  const values: Enquiry = {
    firstName: get("firstName"),
    lastName: get("lastName"),
    email: get("email"),
    subject: get("subject"),
    message: get("message"),
  };

  const errors: ContactState["errors"] = {};
  if (!values.firstName) errors.firstName = "Please enter your first name.";
  if (!values.lastName) errors.lastName = "Please enter your last name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email.";
  if (!values.subject) errors.subject = "Please enter a subject.";
  if (!values.message) errors.message = "Please enter your message.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, values, attempt: Date.now() };
  }

  // Stop one sender (or a script) flooding the inbox: 5 messages per address per 10 minutes,
  // 100 per hour overall. Checked after validation so typos don't use up the allowance.
  const address = await clientAddress();
  if (!rateLimit(`contact:${address}`, 5, 10 * 60_000) || !rateLimit("contact:all", 100, 60 * 60_000)) {
    return { status: "send_failed", values, attempt: Date.now() };
  }

  const sent = await deliverEnquiry(values);
  return sent ? { status: "success" } : { status: "send_failed", values, attempt: Date.now() };
}

/** Emails the enquiry to the business. */
async function deliverEnquiry(enquiry: Enquiry): Promise<boolean> {
  const name = `${enquiry.firstName} ${enquiry.lastName}`;
  const { text, html } = detailsEmail(
    "New website enquiry",
    [
      ["Name", name],
      ["Email", enquiry.email],
      ["Subject", enquiry.subject],
    ],
    "Message",
    enquiry.message,
  );
  return sendEmail({
    subject: `Website enquiry: ${enquiry.subject} (${name})`,
    text,
    html,
    replyTo: enquiry.email,
  });
}
