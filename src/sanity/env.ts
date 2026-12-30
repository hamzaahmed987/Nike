// Public Sanity identifiers for this project. They already ship in the
// browser bundle, so they are safe as fallbacks.
//
// Env vars are only trusted when they are well-formed. A missing, blank or
// malformed value in the hosting dashboard (quotes, spaces, a URL pasted by
// mistake) must never crash the production build.
const clean = (value: string | undefined, pattern: RegExp, fallback: string) => {
  const trimmed = value?.trim().replace(/^["']|["']$/g, "");
  return trimmed && pattern.test(trimmed) ? trimmed : fallback;
};

export const apiVersion = clean(
  process.env.NEXT_PUBLIC_SANITY_API_VERSION,
  /^\d{4}-\d{2}-\d{2}$/,
  "2025-01-17",
);

export const dataset = clean(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  /^[a-z0-9][a-z0-9_-]*$/,
  "production",
);

export const projectId = clean(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  /^[a-z0-9]+$/,
  "rdfs3q9i",
);
