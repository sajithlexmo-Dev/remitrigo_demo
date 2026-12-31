"use server";

import { updateTag } from "next/cache";
import { getPositionById, createApplication } from "@/lib/careers/store";
import { roles } from "@/lib/careers/roles";
import { detailsEmail, sendEmail } from "@/lib/email";
import { clientAddress, rateLimit } from "@/lib/rate-limit";

export type ApplyState = {
  status: "idle" | "success" | "error";
  errors?: Partial<Record<"firstName" | "mobile" | "email" | "positionId" | "cv" | "form", string>>;
  values?: Record<string, string>;
  attempt?: number;
};

const MAX_CV_BYTES = 5 * 1024 * 1024;

/** 5 applications per address per hour and 200 per hour overall (each one stores a file on disk). */
async function withinApplyLimit() {
  const address = await clientAddress();
  return rateLimit(`apply:${address}`, 5, 60 * 60_000) && rateLimit("apply:all", 200, 60 * 60_000);
}
const tooMany = "You have sent several applications in a short time. Please try again in an hour.";

// Accepted CV types, checked by the file's first bytes rather than its name
const cvTypes = [
  { ext: ".pdf", type: "application/pdf", magic: [0x25, 0x50, 0x44, 0x46] }, // %PDF
  {
    ext: ".docx",
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    magic: [0x50, 0x4b, 0x03, 0x04], // ZIP container
  },
  { ext: ".doc", type: "application/msword", magic: [0xd0, 0xcf, 0x11, 0xe0] }, // OLE container
];

function detectCv(name: string, bytes: Buffer) {
  const lower = name.toLowerCase();
  return cvTypes.find((t) => lower.endsWith(t.ext) && t.magic.every((b, i) => bytes[i] === b)) ?? null;
}

export async function submitApplication(_prev: ApplyState, formData: FormData): Promise<ApplyState> {
  // Spam trap: hidden field that people never fill in
  if (String(formData.get("company_website") ?? "")) return { status: "success" };

  const get = (key: string, max: number) => String(formData.get(key) ?? "").trim().slice(0, max);
  const values = {
    firstName: get("firstName", 80),
    lastName: get("lastName", 80),
    mobile: get("mobile", 40),
    email: get("email", 200),
    positionId: get("positionId", 80),
    message: get("message", 4000),
  };

  const errors: ApplyState["errors"] = {};
  if (!values.firstName) errors.firstName = "Please enter your first name.";
  if (!/^[+\d][\d\s()-]{7,}$/.test(values.mobile)) errors.mobile = "Please enter a valid mobile number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email.";

  const position = values.positionId ? await getPositionById(values.positionId) : null;
  if (!position || position.status !== "open") errors.positionId = "Please choose an open position.";

  let cv: { bytes: Buffer; originalName: string; type: string; ext: string } | null = null;
  const file = formData.get("cv");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_CV_BYTES) {
      errors.cv = "Your CV must be 5 MB or smaller.";
    } else {
      const bytes = Buffer.from(await file.arrayBuffer());
      const kind = detectCv(file.name, bytes);
      if (!kind) errors.cv = "Please upload your CV as a PDF or Word document (.pdf, .doc or .docx).";
      else cv = { bytes, originalName: file.name.slice(0, 150), type: kind.type, ext: kind.ext };
    }
  }

  if (Object.keys(errors).length > 0 || !position) {
    return { status: "error", errors, values, attempt: Date.now() };
  }

  if (!(await withinApplyLimit())) {
    return { status: "error", errors: { form: tooMany }, values, attempt: Date.now() };
  }

  let application;
  try {
    application = await createApplication(
      { ...values, positionId: position.id, positionTitle: position.title },
      cv,
    );
  } catch (error) {
    console.error("Careers: could not save application", error);
    return {
      status: "error",
      errors: { form: "Sorry, we could not send your application. Please try again." },
      values,
      attempt: Date.now(),
    };
  }

  // Saved in the admin panel already, so a failed email is logged rather than shown to the applicant.
  const name = `${values.firstName} ${values.lastName}`.trim();
  const { text, html } = detailsEmail(
    `New job application: ${position.title}`,
    [
      ["Position", position.title],
      ["Name", name],
      ["Mobile", values.mobile],
      ["Email", values.email],
      ["CV", cv ? `${cv.originalName} (attached)` : "Not provided"],
    ],
    "Message",
    values.message || undefined,
  );
  const sent = await sendEmail({
    subject: `Job application: ${position.title}, ${name}`,
    text,
    html,
    replyTo: values.email,
    attachments: cv ? [{ filename: cv.originalName, content: cv.bytes }] : [],
  });
  if (!sent) console.error(`Careers: application ${application.id} saved but the email was not sent.`);

  updateTag("positions");
  return { status: "success" };
}

/* ---------- General application (Join us page) ---------- */

export type JoinState = {
  status: "idle" | "success" | "error";
  errors?: Partial<Record<"fullName" | "email" | "phone" | "location" | "role" | "experience" | "cv" | "form", string>>;
  values?: Record<string, string>;
  attempt?: number;
};

export async function submitGeneralApplication(_prev: JoinState, formData: FormData): Promise<JoinState> {
  if (String(formData.get("company_website") ?? "")) return { status: "success" };

  const get = (key: string, max: number) => String(formData.get(key) ?? "").trim().slice(0, max);
  const values = {
    fullName: get("fullName", 120),
    email: get("email", 200),
    phone: get("phone", 40),
    location: get("location", 120),
    role: get("role", 80),
    experience: get("experience", 3),
    note: get("note", 4000),
  };

  const errors: JoinState["errors"] = {};
  if (!values.fullName) errors.fullName = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email.";
  if (!/^[+\d][\d\s()-]{7,}$/.test(values.phone)) errors.phone = "Please enter a valid phone number.";
  if (!values.location) errors.location = "Please enter your city and country.";
  const role = roles.find((r) => r.option === values.role);
  if (!role) errors.role = "Please choose the role you are applying for.";
  const years = Number(values.experience);
  if (values.experience === "" || !Number.isInteger(years) || years < 0 || years > 60)
    errors.experience = "Please enter your years of experience as a whole number.";

  let cv: { bytes: Buffer; originalName: string; type: string; ext: string } | null = null;
  const file = formData.get("cv");
  if (!(file instanceof File) || file.size === 0) {
    errors.cv = "Please attach your resume.";
  } else if (file.size > MAX_CV_BYTES) {
    errors.cv = "Your resume must be 5 MB or smaller.";
  } else {
    const bytes = Buffer.from(await file.arrayBuffer());
    const kind = detectCv(file.name, bytes);
    if (!kind) errors.cv = "Please upload your resume as a PDF or Word document (.pdf, .doc or .docx).";
    else cv = { bytes, originalName: file.name.slice(0, 150), type: kind.type, ext: kind.ext };
  }

  if (Object.keys(errors).length > 0 || !role) {
    return { status: "error", errors, values, attempt: Date.now() };
  }

  if (!(await withinApplyLimit())) {
    return { status: "error", errors: { form: tooMany }, values, attempt: Date.now() };
  }

  let application;
  try {
    application = await createApplication(
      {
        positionId: "",
        positionTitle: `${role.option} (general application)`,
        firstName: values.fullName,
        lastName: "",
        mobile: values.phone,
        email: values.email,
        message: values.note,
        location: values.location,
        experience: `${years} year${years === 1 ? "" : "s"}`,
      },
      cv,
    );
  } catch (error) {
    console.error("Careers: could not save general application", error);
    return {
      status: "error",
      errors: { form: "Sorry, we could not send your application. Please try again." },
      values,
      attempt: Date.now(),
    };
  }

  const { text, html } = detailsEmail(
    `New job application: ${role.option}`,
    [
      ["Role", role.option],
      ["Name", values.fullName],
      ["Email", values.email],
      ["Phone", values.phone],
      ["Location", values.location],
      ["Experience", `${years} year${years === 1 ? "" : "s"}`],
      ["Resume", cv ? `${cv.originalName} (attached)` : "Not provided"],
    ],
    "About them",
    values.note || undefined,
  );
  const sent = await sendEmail({
    subject: `Job application: ${role.option}, ${values.fullName}`,
    text,
    html,
    replyTo: values.email,
    attachments: cv ? [{ filename: cv.originalName, content: cv.bytes }] : [],
  });
  if (!sent) console.error(`Careers: application ${application.id} saved but the email was not sent.`);

  updateTag("positions");
  return { status: "success" };
}
