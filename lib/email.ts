// Sends email through Resend (https://resend.com). Server only.
// Needs RESEND_API_KEY and CONTACT_TO_EMAIL; CONTACT_FROM_EMAIL is optional (see .env.example).

type Attachment = { filename: string; content: Buffer };

export async function sendEmail({
  subject,
  text,
  html,
  replyTo,
  attachments = [],
}: {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
  attachments?: Attachment[];
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL?.trim() || "Remitrigo Website <onboarding@resend.dev>";

  // Visitors' names end up in the subject: keep it to one plain line
  subject = subject.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, 200);

  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "development") {
      // Lets forms be tried locally before email is configured.
      console.warn(`Email is not configured (RESEND_API_KEY / CONTACT_TO_EMAIL). Would send: "${subject}"\n${text}`);
      return true;
    }
    console.error("Email: RESEND_API_KEY or CONTACT_TO_EMAIL is not set; email not sent.");
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: to.split(",").map((address) => address.trim()),
        reply_to: replyTo,
        subject,
        text,
        html,
        attachments: attachments.map((a) => ({
          filename: a.filename.replace(/[^\w.\- ]+/g, "_"),
          content: a.content.toString("base64"),
        })),
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      console.error("Email: Resend returned", res.status, await res.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error("Email: could not reach Resend", error);
    return false;
  }
}

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Simple branded email: a title, a table of label/value rows, and an optional message block. */
export function detailsEmail(title: string, rows: [string, string][], messageHeading?: string, message?: string) {
  const text = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    ...(message ? ["", messageHeading ?? "Message", message] : []),
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#000;max-width:600px">
      <h2 style="color:#7E0700;margin:0 0 16px">${escapeHtml(title)}</h2>
      <table cellpadding="6" style="border-collapse:collapse">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="color:#666;vertical-align:top">${escapeHtml(label)}</td><td><strong>${escapeHtml(value)}</strong></td></tr>`,
          )
          .join("")}
      </table>
      ${
        message
          ? `<h3 style="margin:24px 0 8px">${escapeHtml(messageHeading ?? "Message")}</h3><p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>`
          : ""
      }
    </div>`;

  return { text, html };
}
