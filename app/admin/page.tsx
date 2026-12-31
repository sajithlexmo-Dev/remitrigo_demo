import Link from "next/link";
import { Suspense } from "react";
import { removeApplication, removePosition, setPositionStatus } from "./actions";
import { AdminLoading, AdminShell } from "@/components/admin/AdminUi";
import { ActionButton } from "@/components/admin/ConfirmButton";
import { requireAdmin } from "@/lib/admin/auth";
import { RETENTION_MONTHS } from "@/lib/careers/retention";
import { listApplications, listPositions } from "@/lib/careers/store";

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <Dashboard />
    </Suspense>
  );
}

const dateFormat = new Intl.DateTimeFormat("en-AU", { dateStyle: "medium", timeStyle: "short", timeZone: "Australia/Sydney" });

function formatSize(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.ceil(bytes / 1024)} KB`;
}

async function Dashboard() {
  await requireAdmin();
  const [positions, applications] = await Promise.all([listPositions(), listApplications()]);
  const countFor = (id: string) => applications.filter((a) => a.positionId === id).length;

  return (
    <AdminShell
      title="Careers"
      action={
        <Link
          href="/admin/positions/new"
          className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          + Add position
        </Link>
      }
    >
      <section aria-labelledby="positions-heading">
        <h2 id="positions-heading" className="text-xl font-semibold">
          Positions <span className="text-black/40">({positions.length})</span>
        </h2>
        {positions.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-white p-8 text-center text-black/60 ring-1 ring-black/5">
            No positions yet. Use <strong>Add position</strong> to post your first role.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-black/5 overflow-hidden rounded-2xl bg-white ring-1 ring-black/5">
            {positions.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-4 px-6 py-5">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{p.title}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        p.status === "open" ? "bg-green-100 text-green-800" : "bg-black/5 text-black/60"
                      }`}
                    >
                      {p.status === "open" ? "Open" : "Closed"}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-black/55">
                    {[p.location, p.employmentType].filter(Boolean).join(" · ") || "No location set"} ·{" "}
                    {countFor(p.id)} application{countFor(p.id) === 1 ? "" : "s"}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  {p.status === "open" && (
                    <Link href={`/careers/${p.slug}`} className="rounded-full px-3 py-2 text-black/60 hover:text-brand">
                      View
                    </Link>
                  )}
                  <Link href={`/admin/positions/${p.id}/edit`} className="rounded-full px-3 py-2 text-black/60 hover:text-brand">
                    Edit
                  </Link>
                  <ActionButton
                    action={setPositionStatus.bind(null, p.id, p.status === "open" ? "closed" : "open")}
                    className="rounded-full px-3 py-2 text-black/60 hover:text-brand"
                  >
                    {p.status === "open" ? "Close" : "Reopen"}
                  </ActionButton>
                  <ActionButton
                    action={removePosition.bind(null, p.id)}
                    confirmText={`Delete "${p.title}"? Its applications are kept.`}
                    className="rounded-full px-3 py-2 text-red-600 hover:bg-red-50"
                  >
                    Delete
                  </ActionButton>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="applications-heading" className="mt-14">
        <h2 id="applications-heading" className="text-xl font-semibold">
          Applications <span className="text-black/40">({applications.length})</span>
        </h2>
        <p className="mt-1 text-sm text-black/60">
          Applications and their CVs are deleted automatically {RETENTION_MONTHS} months after they arrive.
        </p>
        {applications.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-white p-8 text-center text-black/60 ring-1 ring-black/5">
            No applications yet.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {applications.map((a) => (
              <li key={a.id} className="rounded-2xl bg-white px-6 py-5 ring-1 ring-black/5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold">
                      {a.firstName} {a.lastName}
                      <span className="font-normal text-black/50"> · {a.positionTitle}</span>
                    </p>
                    <p className="mt-1 text-sm text-black/60">
                      <a href={`mailto:${a.email}`} className="hover:text-brand">
                        {a.email}
                      </a>{" "}
                      ·{" "}
                      <a href={`tel:${a.mobile}`} className="hover:text-brand">
                        {a.mobile}
                      </a>{" "}
                      · {dateFormat.format(new Date(a.createdAt))}
                    </p>
                    {(a.location || a.experience) && (
                      <p className="mt-1 text-sm text-black/60">
                        {[a.location, a.experience && `${a.experience} experience`].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {a.cv ? (
                      <a
                        href={`/admin/applications/${a.id}/cv`}
                        className="rounded-full bg-brand/10 px-4 py-2 text-brand hover:bg-brand hover:text-white"
                      >
                        Download CV ({formatSize(a.cv.size)})
                      </a>
                    ) : (
                      <span className="px-3 py-2 text-black/40">No CV</span>
                    )}
                    <ActionButton
                      action={removeApplication.bind(null, a.id)}
                      confirmText={`Delete the application from ${a.firstName} ${a.lastName}? This also deletes their CV and cannot be undone.`}
                      className="rounded-full px-3 py-2 text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </ActionButton>
                  </div>
                </div>
                {a.message && (
                  <p className="mt-3 whitespace-pre-wrap rounded-xl bg-cream px-4 py-3 text-sm text-black/75">{a.message}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </AdminShell>
  );
}
