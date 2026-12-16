/** Evaluated when the page is built, so static pages show their build. */
export const buildDate = new Date().toISOString().slice(0, 10);

/** Short commit SHA on Vercel deployments; undefined elsewhere. */
export const commitSha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7);
