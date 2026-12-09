/**
 * Who may sign in: the numeric GitHub user IDs in ALLOWED_GITHUB_IDS (comma-separated).
 * With no list configured, production refuses everyone and local development allows anyone.
 */
export function isAllowedGitHubId(
  id: string | undefined,
  { ALLOWED_GITHUB_IDS, NODE_ENV }: Record<string, string | undefined> = process.env,
): boolean {
  const allowed = (ALLOWED_GITHUB_IDS ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  if (allowed.length === 0) return NODE_ENV !== "production";
  return id !== undefined && allowed.includes(id);
}
