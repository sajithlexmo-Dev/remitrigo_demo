import Link from "next/link";
import { logout } from "@/app/admin/actions";

export function AdminShell({
  title,
  back,
  action,
  children,
}: {
  title: string;
  back?: { href: string; label: string };
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          {back && (
            <Link href={back.href} className="text-sm font-medium text-black/60 hover:text-brand">
              ← {back.label}
            </Link>
          )}
          <p className="eyebrow mt-1">Admin</p>
          <h1 className="mt-1 text-3xl font-semibold">{title}</h1>
        </div>
        <div className="flex items-center gap-3">
          {action}
          <form action={logout}>
            <button className="rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold hover:border-brand hover:text-brand">
              Sign out
            </button>
          </form>
        </div>
      </div>
      <div className="mt-10">{children}</div>
    </div>
  );
}

export function AdminLoading() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8" aria-busy="true">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-black/10" />
      <div className="mt-10 h-64 animate-pulse rounded-3xl bg-white" />
    </div>
  );
}

export const adminInput =
  "w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-[15px] outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10";
