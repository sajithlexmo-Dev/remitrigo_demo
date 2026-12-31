// File-based storage for careers data. Runs on the server only (uses the file system).
// Data lives in DATA_DIR (default: ./data), which must be on a permanent disk and backed up.
import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { RETENTION_MONTHS } from "./retention";
import type { Application, Position, StoredCv } from "./types";

const dataDir = path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR || path.join(process.cwd(), "data"));
const positionsFile = path.join(dataDir, "positions.json");
const applicationsFile = path.join(dataDir, "applications.json");
const cvDir = path.join(dataDir, "cvs");

async function readJson<T>(file: string): Promise<T[]> {
  try {
    return JSON.parse(await readFile(file, "utf8")) as T[];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

// Writes go through one queue and land via rename, so a crash never leaves a half-written file.
// The queue is global because Next.js can load this module more than once in the same process
// (pages, Server Actions, the daily clean-up), and all copies must take turns.
const shared = globalThis as typeof globalThis & { careersWriteQueue?: Promise<unknown> };
function update<T>(file: string, change: (items: T[]) => T[]): Promise<T[]> {
  const run = (shared.careersWriteQueue ?? Promise.resolve()).then(async () => {
    await mkdir(path.dirname(file), { recursive: true });
    const next = change(await readJson<T>(file));
    const temp = `${file}.${randomUUID()}.tmp`;
    await writeFile(temp, JSON.stringify(next, null, 2), "utf8");
    await rename(temp, file);
    return next;
  });
  shared.careersWriteQueue = run.catch(() => undefined);
  return run;
}

/* ---------- Positions ---------- */

export async function listPositions(): Promise<Position[]> {
  const items = await readJson<Position>(positionsFile);
  return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getPositionById(id: string) {
  return (await listPositions()).find((p) => p.id === id) ?? null;
}

export async function getPositionBySlug(slug: string) {
  return (await listPositions()).find((p) => p.slug === slug) ?? null;
}

export type PositionInput = Omit<Position, "id" | "slug" | "createdAt" | "updatedAt">;

function slugify(title: string) {
  return (
    title
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "position"
  );
}

// Addresses used by fixed pages under /careers, so no position can take them
const reservedSlugs = new Set(["join-us"]);

function uniqueSlug(title: string, items: Position[], ownId?: string) {
  const base = slugify(title);
  let slug = base;
  for (let n = 2; reservedSlugs.has(slug) || items.some((p) => p.slug === slug && p.id !== ownId); n++)
    slug = `${base}-${n}`;
  return slug;
}

export async function createPosition(input: PositionInput) {
  const now = new Date().toISOString();
  let created: Position | undefined;
  await update<Position>(positionsFile, (items) => {
    created = { ...input, id: randomUUID(), slug: uniqueSlug(input.title, items), createdAt: now, updatedAt: now };
    return [...items, created];
  });
  return created!;
}

export async function updatePosition(id: string, input: Partial<PositionInput>) {
  await update<Position>(positionsFile, (items) =>
    items.map((p) =>
      p.id === id
        ? {
            ...p,
            ...input,
            slug: input.title && input.title !== p.title ? uniqueSlug(input.title, items, id) : p.slug,
            updatedAt: new Date().toISOString(),
          }
        : p,
    ),
  );
}

export async function deletePosition(id: string) {
  await update<Position>(positionsFile, (items) => items.filter((p) => p.id !== id));
}

/* ---------- Applications ---------- */

export async function listApplications(): Promise<Application[]> {
  const items = await readJson<Application>(applicationsFile);
  return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getApplication(id: string) {
  return (await listApplications()).find((a) => a.id === id) ?? null;
}

export async function createApplication(
  input: Omit<Application, "id" | "createdAt" | "cv">,
  cv: { bytes: Buffer; originalName: string; type: string; ext: string } | null,
) {
  const id = randomUUID();
  let stored: StoredCv | null = null;
  if (cv) {
    await mkdir(cvDir, { recursive: true });
    const storedName = `${id}${cv.ext}`;
    await writeFile(path.join(cvDir, storedName), cv.bytes);
    stored = { storedName, originalName: cv.originalName, size: cv.bytes.length, type: cv.type };
  }
  const application: Application = { ...input, id, cv: stored, createdAt: new Date().toISOString() };
  await update<Application>(applicationsFile, (items) => [...items, application]);
  return application;
}

export async function readCv(cv: StoredCv) {
  // storedName is generated by us, but keep the path inside cvDir regardless
  const file = path.join(cvDir, path.basename(cv.storedName));
  return readFile(file);
}

/** Permanently deletes applications older than RETENTION_MONTHS, with their CVs. Returns how many. */
export async function deleteExpiredApplications() {
  const cutoff = new Date();
  cutoff.setUTCMonth(cutoff.getUTCMonth() - RETENTION_MONTHS);

  const deleted = new Set<string>();
  for (const app of await listApplications()) {
    // An unreadable date compares as false, so that application is kept
    if (!(Date.parse(app.createdAt) < cutoff.getTime())) continue;
    try {
      if (app.cv) await unlink(path.join(cvDir, path.basename(app.cv.storedName)));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
        // Keep the record, so the CV isn't forgotten on disk and the next run tries again
        console.error(`Careers: could not delete the CV of expired application ${app.id}`, error);
        continue;
      }
    }
    deleted.add(app.id);
  }
  if (deleted.size > 0) {
    await update<Application>(applicationsFile, (items) => items.filter((a) => !deleted.has(a.id)));
  }
  return deleted.size;
}

export async function deleteApplication(id: string) {
  const app = await getApplication(id);
  await update<Application>(applicationsFile, (items) => items.filter((a) => a.id !== id));
  if (app?.cv) await unlink(path.join(cvDir, path.basename(app.cv.storedName))).catch(() => undefined);
}
