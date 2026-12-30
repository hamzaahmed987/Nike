export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-17'

// Fall back to the project's public Sanity identifiers so production
// builds (e.g. on Vercel) don't fail when the env vars aren't set.
// These values are public — they already ship in the browser bundle.
export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production'

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'rdfs3q9i'
