import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdminLoading, AdminShell } from "@/components/admin/AdminUi";
import { PositionForm } from "@/components/admin/PositionForm";
import { requireAdmin } from "@/lib/admin/auth";
import { getPositionById } from "@/lib/careers/store";

export default function EditPositionPage({ params }: PageProps<"/admin/positions/[id]/edit">) {
  return (
    <Suspense fallback={<AdminLoading />}>
      <EditPosition params={params} />
    </Suspense>
  );
}

async function EditPosition({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const position = await getPositionById(id);
  if (!position) notFound();
  return (
    <AdminShell title={`Edit: ${position.title}`} back={{ href: "/admin", label: "All positions" }}>
      <PositionForm position={position} />
    </AdminShell>
  );
}
