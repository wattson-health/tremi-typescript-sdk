import createClient, { type ClientOptions } from "openapi-fetch";
import type { paths } from "./schema.js";

export type { components, operations, paths } from "./schema.js";

export interface TremiClientOptions extends Omit<ClientOptions, "baseUrl" | "headers"> {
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
  return createClient<paths>({ ...options, baseUrl, headers });
}
