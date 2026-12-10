import createClient, { type ClientOptions } from "openapi-fetch";
import { queryStyles, type paths } from "./schema.js";

export type { components, operations, paths } from "./schema.js";

export interface TremiClientOptions extends Omit<
  ClientOptions,
  "baseUrl" | "headers"
> {
  apiKey: string;
  baseUrl?: string;
  headers?: HeadersInit;
}

/** Create a Tremi client using a server-side organization key. */
export function createTremiClient({
  apiKey,
  baseUrl = "https://app.tremi.ai",
  ...options
}: TremiClientOptions) {
  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${apiKey}`);
  const client = createClient<paths>({ ...options, baseUrl, headers });
  client.use({
    onRequest({ request, schemaPath, params }) {
      const styles = queryStyles[`${request.method} ${schemaPath}`];
      if (!styles) return;

      // openapi-fetch already sends repeated arrays and deep objects by default.
      // Rewrite the fields that instead require a single comma-separated value.
      const url = new URL(request.url);
      for (const name of Object.keys(styles)) {
        const value = (params.query as Record<string, unknown> | undefined)?.[
          name
        ];
        if (Array.isArray(value) && value.length > 0) {
          url.searchParams.set(name, value.join(","));
        }
      }
      if (url.href !== request.url) return new Request(url, request);
    },
  });
  return client;
}
