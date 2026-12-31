/**
 * The live site's address, from SITE_URL (for example https://www.example.com.au).
 * Null until it is set, so we never publish links to a guessed domain.
 * Read when the site is built: rebuild after changing it.
 */
export const siteUrl = process.env.SITE_URL?.trim() ? new URL(process.env.SITE_URL.trim()).origin : null;
