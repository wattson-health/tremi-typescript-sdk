// Exercise the environment contract through the installed SDK's normal transports.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { TremiApiClient } from "@wattson-health/tremi-sdk";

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
  assert.equal(request.redirect, "error");
  return Promise.resolve(Response.json(page));
};

for (const [key, baseUrl, expected] of cases) {
  const token = keys[key];
  const client = new TremiApiClient({
    token,
    baseUrl: baseUrl ?? undefined,
    fetch: record,
  });
  if (expected) {
    await client.automations.list();
    assert.deepEqual(requests.splice(0), [[expected, `Bearer ${token}`]]);
  } else {
    await assert.rejects(
      client.automations.list(),
      (error) =>
        /origin|key format|authorization header/.test(error.message) &&
        !error.message.includes(token),
    );
    assert.deepEqual(requests, []);
  }
}

// Force the second provider result to finish first. Each request keeps its own
// destination and token, even when the resource client is already cached.
let allowFirst;
const firstPending = new Promise((resolve) => {
  allowFirst = resolve;
});
let providerCalls = 0;
const dynamic = new TremiApiClient({
  token: () => (++providerCalls === 1 ? firstPending : keys.live),
  fetch: record,
});
const pending = dynamic.automations.list();
await dynamic.automations.list();
allowFirst(keys.staging);
await pending;
assert.deepEqual(requests.splice(0), [
  ["https://app.tremi.ai", `Bearer ${keys.live}`],
  ["https://staging.tremi.ai", `Bearer ${keys.staging}`],
]);
assert.equal(providerCalls, 2);

const override = new TremiApiClient({
  token: keys.live,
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
  ["https://staging.tremi.ai", `Bearer ${keys.staging}`],
  ["https://staging.tremi.ai", `Bearer ${keys.staging}`],
  ["https://app.tremi.ai", `Bearer ${keys.live}`],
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
  override.fetch("blob:https://staging.tremi.ai/wrapped-endpoint"),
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
await assert.rejects(explicitEnvironment.automations.list(), /does not match/);
assert.equal(requests.length, 0);

let attempts = 0;
let retryProviderCalls = 0;
const retry = new TremiApiClient({
  token: () => (++retryProviderCalls === 1 ? keys.staging : keys.live),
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
  ["https://staging.tremi.ai", `Bearer ${keys.staging}`],
  ["https://staging.tremi.ai", `Bearer ${keys.staging}`],
]);

// A raw fetch keeps the validated URL even if the caller reuses its URL object
// while the first attempt is in flight.
requests.length = 0;
const rawUrl = new URL("https://staging.tremi.ai/api/public/v1/automations/");
let rawAttempts = 0;
const raw = new TremiApiClient({
  token: keys.staging,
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
  ["https://staging.tremi.ai", `Bearer ${keys.staging}`],
  ["https://staging.tremi.ai", `Bearer ${keys.staging}`],
]);
