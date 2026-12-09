import { describe, expect, it } from "vitest";
import { isAllowedGitHubId } from "./sign-in-allowlist";

describe("sign-in allowlist", () => {
  const env = { ALLOWED_GITHUB_IDS: "111, 222", NODE_ENV: "production" };

  it("allows only listed GitHub IDs", () => {
    expect(isAllowedGitHubId("111", env)).toBe(true);
    expect(isAllowedGitHubId("222", env)).toBe(true);
    expect(isAllowedGitHubId("333", env)).toBe(false);
    expect(isAllowedGitHubId("11", env)).toBe(false);
    expect(isAllowedGitHubId(undefined, env)).toBe(false);
  });

  it("fails closed in production when no list is configured", () => {
    expect(isAllowedGitHubId("111", { NODE_ENV: "production" })).toBe(false);
    expect(isAllowedGitHubId("111", { ALLOWED_GITHUB_IDS: " , ", NODE_ENV: "production" })).toBe(
      false,
    );
  });

  it("stays open for local development without a list", () => {
    expect(isAllowedGitHubId(undefined, { NODE_ENV: "development" })).toBe(true);
  });
});
