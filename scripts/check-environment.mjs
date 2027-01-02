// Exercise the environment contract through the installed SDK's normal transports.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { TremiApiClient } = process.argv.includes("--commonjs")
  ? require("@wattson-health/tremi-sdk")
  : await import("@wattson-health/tremi-sdk");

const { keys, cases } = JSON.parse(
  readFileSync(new URL("./environment-fixtures.json", import.meta.url), "utf8"),
);
const page = { count: 0, next: null, previous: null, results: [] };
const requests = [];
const record = (url, init) => {
  const request = new Request(url, init);
  requests.push([
    new URL(request.url).origin,
    request.headers.get("Authorization"),
  ]);
  if (request.headers.has("Authorization"))
    assert.equal(request.redirect, "error");
  return Promise.resolve(Response.json(page));
};

const httpsOnly = process.argv.includes("--https-only");
for (const [key, baseUrl, defaultExpected] of cases) {
  const token = keys[key];
  const expected =
    httpsOnly && defaultExpected?.startsWith("http:") ? null : defaultExpected;
  const authorization = token === undefined ? null : `Bearer ${token}`;
  const client = new TremiApiClient({
    token,
    ...(token === undefined && { auth: false }),
    baseUrl: baseUrl ?? undefined,
    fetch: record,
  });
  if (expected) {
    await client.automations.list();
    await client.fetch("/api/public/v1/automations/");
    assert.deepEqual(requests.splice(0), [
      [expected, authorization],
      [expected, authorization],
    ]);
  } else {
    const sanitized = (error) =>
      error.name === "TremiConfigurationError" &&
      (token === undefined || !error.message.includes(token));
    await assert.rejects(client.automations.list(), sanitized);
    await assert.rejects(
      client.fetch("/api/public/v1/automations/"),
      sanitized,
    );
    assert.deepEqual(requests, []);
  }
}

const customOrigin = "https://developer.example.test";

// Force the second provider result to finish first. Each request keeps its own
// destination and token, even when the resource client is already cached.
let allowFirst;
const firstPending = new Promise((resolve) => {
  allowFirst = resolve;
});
let providerCalls = 0;
const dynamic = new TremiApiClient({
  token: () => (++providerCalls === 1 ? firstPending : keys.live),
  baseUrl: customOrigin,
  fetch: record,
});
const pending = dynamic.automations.list();
await dynamic.automations.list();
allowFirst(keys.staging);
await pending;
assert.deepEqual(requests.splice(0), [
  [customOrigin, `Bearer ${keys.live}`],
  ["https://developer.example.test", `Bearer ${keys.staging}`],
]);
assert.equal(providerCalls, 2);

const override = new TremiApiClient({
  token: keys.live,
  baseUrl: customOrigin,
  auth: async () => ({ headers: { authorization: `Bearer ${keys.staging}` } }),
  headers: { Authorization: `Bearer ${keys.live}` },
  fetch: record,
});
await override.automations.list();
await override.fetch("/api/public/v1/automations/");
await override.fetch("/api/public/v1/automations/", {
  headers: { AUTHORIZATION: `Bearer ${keys.live}` },
});
assert.deepEqual(requests.splice(0), [
  ["https://developer.example.test", `Bearer ${keys.staging}`],
  ["https://developer.example.test", `Bearer ${keys.staging}`],
  [customOrigin, `Bearer ${keys.live}`],
]);
await assert.rejects(
  override.fetch("https://app.tremi.ai/api/public/v1/automations/"),
  /outside the Tremi API origin/,
);
await assert.rejects(
  override.fetch(
    new Request("https://tremi.invalid/api/public/v1/automations/", {
      headers: { Authorization: `Bearer ${keys.staging}` },
    }),
  ),
  /outside the Tremi API origin/,
);
await assert.rejects(
  override.fetch("blob:https://developer.example.test/wrapped-endpoint"),
  /outside the Tremi API origin/,
);
assert.equal(requests.length, 0);

const rawAuthorization = new TremiApiClient({
  token: keys.local,
  baseUrl: "https://developer.example.test",
  auth: async () => ({ headers: { authorization: keys.live } }),
  fetch: record,
});
await assert.rejects(
  rawAuthorization.automations.list(),
  /Invalid Tremi authorization header/,
);
await assert.rejects(
  rawAuthorization.fetch("/api/public/v1/automations/", {
    headers: { Authorization: keys.live },
  }),
  /Invalid Tremi authorization header/,
);
assert.equal(requests.length, 0);

// A custom, non-bearer provider supplies no Tremi routing information.
const custom = new TremiApiClient({
  auth: async () => ({ headers: { Authorization: "Custom fixture" } }),
  baseUrl: "https://developer.example.test",
  fetch: record,
});
await custom.automations.list();
assert.deepEqual(requests.splice(0), [
  ["https://developer.example.test", "Custom fixture"],
]);

const explicitEnvironment = new TremiApiClient({
  token: keys.staging,
  environment: "https://app.tremi.ai",
  fetch: record,
});
await assert.rejects(
  explicitEnvironment.automations.list(),
  /production API origin/,
);
const overriddenProduction = new TremiApiClient({
  token: keys.live,
  fetch: record,
});
const rejectedOverride = {
  headers: { authorization: `Bearer ${keys.staging}` },
};
// Generated methods apply managed auth after caller headers. The raw fetch
// escape hatch lets the caller's final header override that managed auth.
await overriddenProduction.automations.list({}, rejectedOverride);
assert.deepEqual(requests.splice(0), [
  ["https://app.tremi.ai", `Bearer ${keys.live}`],
]);
const rejectedAuth = new TremiApiClient({
  token: keys.live,
  auth: async () => rejectedOverride,
  fetch: record,
});
await assert.rejects(rejectedAuth.automations.list(), /explicit API origin/);
await assert.rejects(
  overriddenProduction.fetch("/api/public/v1/automations/", rejectedOverride),
  /explicit API origin/,
);
assert.equal(requests.length, 0);

let attempts = 0;
let retryProviderCalls = 0;
const retry = new TremiApiClient({
  token: () => (++retryProviderCalls === 1 ? keys.staging : keys.live),
  baseUrl: customOrigin,
  maxRetries: 1,
  fetch: async (url, init) => {
    await record(url, init);
    if (++attempts === 1) {
      return Response.json(
        { detail: "Try again" },
        { status: 503, headers: { "Retry-After": "0" } },
      );
    }
    return Response.json(page);
  },
});
await retry.automations.list();
assert.equal(retryProviderCalls, 1);
assert.deepEqual(requests, [
  ["https://developer.example.test", `Bearer ${keys.staging}`],
  ["https://developer.example.test", `Bearer ${keys.staging}`],
]);

// A raw fetch keeps the validated URL even if the caller reuses its URL object
// while the first attempt is in flight.
requests.length = 0;
const rawUrl = new URL(
  "https://developer.example.test/api/public/v1/automations/",
);
let rawAttempts = 0;
const raw = new TremiApiClient({
  token: keys.staging,
  baseUrl: customOrigin,
  maxRetries: 1,
  fetch: async (url, init) => {
    await record(url, init);
    if (++rawAttempts === 1) {
      rawUrl.hostname = "tremi.invalid";
      return Response.json(
        {},
        { status: 503, headers: { "Retry-After": "0" } },
      );
    }
    return Response.json(page);
  },
});
await raw.fetch(rawUrl);
assert.deepEqual(requests, [
  ["https://developer.example.test", `Bearer ${keys.staging}`],
  ["https://developer.example.test", `Bearer ${keys.staging}`],
]);
