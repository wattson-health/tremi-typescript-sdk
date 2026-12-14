// The packager copies this smoke test into a temporary Node project and
// runs it after installing the tarball. It takes no arguments. The installed
// package and its bundled provenance select the production or bootstrap
// contract. A mock fetch checks authentication and request/response behavior
// without calling a Tremi deployment.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { TremiApiClient, TremiApiError } from "@wattson-health/tremi-sdk";
import source from "@wattson-health/tremi-sdk/provenance.json" with { type: "json" };

const { version: installedVersion } = JSON.parse(
  readFileSync(
    new URL(
      "./node_modules/@wattson-health/tremi-sdk/package.json",
      import.meta.url,
    ),
    "utf8",
  ),
);
const { keys } = JSON.parse(
  readFileSync(new URL("./environment-fixtures.json", import.meta.url), "utf8"),
);
const automation = "00000000-0000-4000-8000-000000000001";
const action = "00000000-0000-4000-8000-000000000002";
const run = "00000000-0000-4000-8000-000000000003";
const runPath = `/api/public/v1/automations/${automation}/runs/`;
const rerunPath = `/api/public/v1/actions/${action}/rerun/`;
const runMetadataPath = `/api/public/v1/runs/${run}/metadata/`;
const groupMetadataPath = `/api/public/v1/run-groups/${run}/metadata/`;
const page = { count: 0, next: null, previous: null, results: [] };
const validationBody = { inputs: { email: ["Required"] } };
const receipt = {
  id: run,
  automation_id: automation,
  automation_version: 1,
  metadata: {},
  status: "pending",
  effective_scheduled_at: null,
  scheduled_at: null,
  started_at: null,
};
const requests = new Map();
let expectedHost = "app.tremi.ai";
const keyFor = (path, key = "") => `${path}|${key}`;

async function responseFor(input, init) {
  const request = new Request(input, init);
  const url = new URL(request.url);
  assert.equal(url.host, expectedHost);
  const token = expectedHost === "app.tremi.ai" ? keys.live : keys.local;
  assert.equal(request.headers.get("Authorization"), `Bearer ${token}`);
  assert.equal(request.headers.get("X-Fern-SDK-Version"), installedVersion);
  assert.equal(
    request.headers.get("User-Agent"),
    `@wattson-health/tremi-sdk/${installedVersion}`,
  );
  const key = request.headers.get("Idempotency-Key") ?? "";
  const path = url.pathname;
  const index = keyFor(path, key);
  const prior = requests.get(index) ?? [];
  const count = prior.length;
  prior.push({
    key,
    query: [...url.searchParams],
    body: request.body ? await request.json() : null,
  });
  requests.set(index, prior);

  if (path === "/__tremi_sdk_example__/")
    return Response.json({ status: "ok" });
  if (path === "/api/public/v1/automations/") {
    return Response.json(page);
  }
  if (path === "/api/public/v1/runs/" || path === "/api/public/v1/run-groups/")
    return Response.json(page);
  if (path === runMetadataPath || path === groupMetadataPath) {
    assert.equal(request.method, "PATCH");
    return Response.json(prior.at(-1).body);
  }
  if (path === runPath && key === "run-validation") {
    return Response.json(validationBody, { status: 400 });
  }
  if (path === runPath) {
    if (count === 0) {
      return Response.json(
        { detail: "Transient" },
        { status: 503, headers: { "Retry-After": "0" } },
      );
    }
    const replay = count >= 2;
    return Response.json(receipt, {
      status: replay ? 200 : 201,
      headers: { "Idempotent-Replay": String(replay) },
    });
  }
  assert.equal(path, rerunPath);
  return Response.json(
    { detail: "Permanent" },
    { status: 503, headers: { "Retry-After": "0" } },
  );
}

const client = new TremiApiClient({ token: keys.live, fetch: responseFor });
if (source.source_ref === "bootstrap") {
  assert.deepEqual(await client.example.syntheticSdkProbe(), { status: "ok" });
  expectedHost = "api.example.test";
  const overridden = new TremiApiClient({
    token: keys.local,
    baseUrl: "https://api.example.test",
    fetch: responseFor,
  });
  assert.deepEqual(await overridden.example.syntheticSdkProbe(), {
    status: "ok",
  });
  process.exit(0);
}
const listed = await client.automations.list({ limit: 10 });
assert.deepEqual(listed, page);
assert.equal(requests.get(keyFor("/api/public/v1/automations/")).length, 1);
expectedHost = "api.example.test";
const overridden = new TremiApiClient({
  token: keys.local,
  baseUrl: "https://api.example.test",
  fetch: responseFor,
});
assert.deepEqual(await overridden.automations.list({ limit: 10 }), page);
expectedHost = "app.tremi.ai";

const metadata = JSON.stringify({ source: { system: "crm" }, reviewed: false });
await client.runs.list({
  metadata,
  ordering: ["-created_at", "updated_at"],
  status: ["active", "completed"],
});
const params = requests.get(keyFor("/api/public/v1/runs/"))[0].query;
const expected = [
  ["metadata", metadata],
  ["ordering", "-created_at,updated_at"],
  ["status", "active"],
  ["status", "completed"],
];

assert.deepEqual([...params].sort(), [...expected].sort());

assert.deepEqual(await client.runGroups.list({ metadata }), page);
assert.deepEqual(
  requests.get(keyFor("/api/public/v1/run-groups/")).at(-1).query,
  [["metadata", metadata]],
);
const patchBody = {
  metadata: { source: { system: "crm" }, values: ["0012", false, 0, null] },
};
assert.deepEqual(
  await client.runs.metadataPartialUpdate({ run_id: run, body: patchBody }),
  patchBody,
);
assert.deepEqual(
  await client.runGroups.metadataPartialUpdate({
    group_id: run,
    body: patchBody,
  }),
  patchBody,
);
for (const path of [runMetadataPath, groupMetadataPath]) {
  assert.deepEqual(requests.get(keyFor(path)).at(-1).body, patchBody);
}

await assert.rejects(
  client.automations.runsCreate({
    automation_id: automation,
    "Idempotency-Key": "run-retry",
    inputs: {},
  }),
  (error) => error.statusCode === 503,
);
assert.equal(requests.get(keyFor(runPath, "run-retry")).length, 1);

for (const [expectedStatus, expectedReplay] of [
  [201, "false"],
  [200, "true"],
]) {
  const result = await client.automations
    .runsCreate({
      automation_id: automation,
      "Idempotency-Key": "run-retry",
      inputs: {},
    })
    .withRawResponse();
  assert.equal(result.rawResponse.status, expectedStatus);
  assert.equal(
    result.rawResponse.headers.get("Idempotent-Replay"),
    expectedReplay,
  );
  assert.equal(result.data.id, run);
}
const runRequests = requests.get(keyFor(runPath, "run-retry"));
assert.equal(runRequests.length, 3);
for (const request of runRequests)
  assert.deepEqual(request.body, { inputs: {} });

let validation;
await assert.rejects(
  client.automations.runsCreate({
    automation_id: automation,
    "Idempotency-Key": "run-validation",
    inputs: { email: null },
  }),
  (error) => {
    assert.ok(error instanceof TremiApiError);
    assert.deepEqual(error.body, validationBody);
    validation = {
      class: error.constructor.name,
      status: error.statusCode,
      body: error.body,
    };
    return error.statusCode === 400;
  },
);
assert.equal(requests.get(keyFor(runPath, "run-validation")).length, 1);

const rerun = { action_id: action };
await assert.rejects(
  client.actions.rerunCreate(rerun),
  (error) => error.statusCode === 503,
);
const defaultRerunAttempts = requests.get(keyFor(rerunPath)).length;
assert.equal(defaultRerunAttempts, 1);
await assert.rejects(
  client.actions.rerunCreate(rerun, { maxRetries: 0 }),
  (error) => error.statusCode === 503,
);
const disabledRerunAttempts =
  requests.get(keyFor(rerunPath)).length - defaultRerunAttempts;
assert.equal(disabledRerunAttempts, 1);
const noRetry = new TremiApiClient({
  token: keys.live,
  fetch: responseFor,
  maxRetries: 0,
});
const attemptsSoFar = requests.get(keyFor(rerunPath)).length;
await assert.rejects(
  noRetry.actions.rerunCreate(rerun),
  (error) => error.statusCode === 503,
);
const clientDisabledAttempts =
  requests.get(keyFor(rerunPath)).length - attemptsSoFar;
assert.equal(clientDisabledAttempts, 1);

const beforePassThrough = requests.get(keyFor(rerunPath)).length;
const passThrough = await client.fetch(rerunPath, { method: "POST" });
assert.equal(passThrough.status, 503);
const passThroughAttempts =
  requests.get(keyFor(rerunPath)).length - beforePassThrough;
assert.equal(passThroughAttempts, 1);

console.log(
  JSON.stringify(
    {
      default_host_verified_via_mock: "https://app.tremi.ai",
      nullable_pagination: true,
      url_override_verified_via_mock: "https://api.example.test",
      query_wire: params,
      query_matches_contract:
        JSON.stringify([...params].sort()) ===
        JSON.stringify([...expected].sort()),
      idempotency_key_and_body_preserved: true,
      replay_status_and_headers: [
        [201, "false"],
        [200, "true"],
      ],
      validation,
      non_keyed_post_http_503_default_attempts: defaultRerunAttempts,
      passthrough_post_http_503_default_attempts: passThroughAttempts,
      non_keyed_post_http_503_retries_off_attempts: disabledRerunAttempts,
      non_keyed_post_http_503_client_retries_off_attempts:
        clientDisabledAttempts,
    },
    null,
    2,
  ),
);
