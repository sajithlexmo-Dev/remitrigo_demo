// Deletes job applications and their CVs once they pass the retention period: at server start,
// then once a day. Needs a server that keeps running, as does the file storage itself.
import { deleteExpiredApplications } from "./store";

const DAY = 24 * 60 * 60_000;

async function cleanUp() {
  try {
    const deleted = await deleteExpiredApplications();
    // Count only: no personal details in the logs
    if (deleted > 0) console.log(`Careers: deleted ${deleted} application(s) past the retention period.`);
  } catch (error) {
    console.error("Careers: could not delete expired applications; will try again tomorrow.", error);
  }
}

export function scheduleApplicationCleanup() {
  void cleanUp();
  setInterval(cleanUp, DAY).unref();
}
