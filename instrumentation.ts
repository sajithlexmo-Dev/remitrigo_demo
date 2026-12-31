// Next.js calls register() once each time the server starts.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { scheduleApplicationCleanup } = await import("./lib/careers/cleanup");
    scheduleApplicationCleanup();
  }
}
