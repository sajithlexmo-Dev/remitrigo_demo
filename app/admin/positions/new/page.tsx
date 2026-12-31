import { Suspense } from "react";
import { AdminLoading, AdminShell } from "@/components/admin/AdminUi";
import { PositionForm } from "@/components/admin/PositionForm";
import { requireAdmin } from "@/lib/admin/auth";

export default function NewPositionPage() {
  return (
    <Suspense fallback={<AdminLoading />}>
      <NewPosition />
    </Suspense>
  );
}

async function NewPosition() {
  await requireAdmin();
  return (
    <AdminShell title="Add position" back={{ href: "/admin", label: "All positions" }}>
      <PositionForm />
    </AdminShell>
  );
}
