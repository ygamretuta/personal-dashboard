import { describe, expect, it } from "vitest";
import { SENTRY_DATA_COLLECTION, scrubSentryEvent } from "./sentry-scrub";

describe("Sentry scrubbing", () => {
  it("drops OAuth query params, cookies and credential headers", () => {
    const event = scrubSentryEvent({
      request: {
        url: "https://app.test/api/integrations/slack/callback?code=SECRET&state=abc",
        query_string: "code=SECRET",
        data: "token=SECRET",
        cookies: { session: "x" },
        headers: {
          Authorization: "Bearer t",
          Cookie: "a=b",
          "X-Slack-Signature": "v0=1",
          Accept: "*/*",
        },
      },
    });
    expect(event.request).toEqual({
      url: "https://app.test/api/integrations/slack/callback",
      headers: { Accept: "*/*" },
    });
  });

  it("tells the SDK not to collect bodies, query strings or AI prompts in the first place", () => {
    expect(SENTRY_DATA_COLLECTION).toMatchObject({
      httpBodies: [],
      urlQueryParams: false,
      cookies: false,
      genAI: { inputs: false, outputs: false },
    });
  });

  it("leaves events without a request alone", () => {
    expect(scrubSentryEvent({})).toEqual({});
  });
});
