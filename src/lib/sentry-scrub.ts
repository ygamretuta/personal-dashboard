/**
 * What the Sentry SDK may collect. Its defaults gather request bodies, cookies, query strings, AI
 * prompts and local variables, which here means access tokens, OAuth codes and mail content. The
 * scrubber below only sees error events, so collection is turned off at the source (this covers spans too).
 */
export const SENTRY_DATA_COLLECTION = {
  userInfo: false,
  cookies: false,
  httpHeaders: false,
  httpBodies: [] as never[],
  urlQueryParams: false,
  graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false },
  mcp: { inputs: false, outputs: false },
  databaseQueryData: false,
  queues: false,
  stackFrameVariables: false,
};

interface ScrubbableEvent {
  request?: {
    url?: string;
    data?: unknown;
    query_string?: unknown;
    cookies?: unknown;
    headers?: Record<string, string>;
  };
}

const SENSITIVE_HEADERS = ["authorization", "cookie", "x-slack-signature"];

/** Second line of defense on error events: query strings, bodies, cookies and credential headers. */
export function scrubSentryEvent<T extends ScrubbableEvent>(event: T): T {
  const { request } = event;
  if (!request) return event;

  if (request.url) request.url = request.url.split("?")[0];
  delete request.query_string;
  delete request.data;
  delete request.cookies;
  if (request.headers) {
    for (const name of Object.keys(request.headers)) {
      if (SENSITIVE_HEADERS.includes(name.toLowerCase())) delete request.headers[name];
    }
  }
  return event;
}
