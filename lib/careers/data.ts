// Cached reads for the public careers pages. Admin changes call updateTag("positions").
import { cacheTag } from "next/cache";
import { getPositionBySlug, listPositions } from "./store";

export async function getOpenPositions() {
  "use cache";
  cacheTag("positions");
  return (await listPositions()).filter((p) => p.status === "open");
}

export async function getOpenPosition(slug: string) {
  "use cache";
  cacheTag("positions");
  const position = await getPositionBySlug(slug);
  return position?.status === "open" ? position : null;
}
