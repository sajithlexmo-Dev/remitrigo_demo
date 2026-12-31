import { isAdmin } from "@/lib/admin/auth";
import { getApplication, readCv } from "@/lib/careers/store";

export async function GET(_request: Request, { params }: RouteContext<"/admin/applications/[id]/cv">) {
  if (!(await isAdmin())) return new Response("Not found", { status: 404 });

  const { id } = await params;
  const application = await getApplication(id);
  if (!application?.cv) return new Response("Not found", { status: 404 });

  const bytes = await readCv(application.cv);
  const safeName = application.cv.originalName.replace(/[^\w.\- ]+/g, "_");
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": application.cv.type,
      "Content-Disposition": `attachment; filename="${safeName}"`,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
