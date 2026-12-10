import assert from "node:assert/strict";
import { createTremiClient } from "@wattson-health/tremi-sdk";
import provenance from "@wattson-health/tremi-sdk/provenance.json" with { type: "json" };

const automation = "b5656554-ddb4-4553-a1fe-6f6cbc755201";
const run = "64fd279f-fc49-41b4-bd7a-434ca6491741";
let attempts = 0;

const fetch = async (input, options) => {
  const request = new Request(input, options);
  const path = new URL(request.url).pathname;
  assert.equal(request.headers.get("Authorization"), "Bearer test-key");
  if (path === "/__tremi_sdk_example__/") {
    return Response.json({ status: "ok" });
  }
  if (path === `/api/public/v1/automations/${automation}/runs/`) {
    assert.equal(request.headers.get("Idempotency-Key"), "tremi-test");
    if ((await request.json()).inputs.required_field === null) {
      return Response.json(
        { inputs: { required_field: ["Required"] } },
        { status: 400 },
      );
    }
    attempts += 1;
    return Response.json(
      { id: run },
      {
        status: attempts === 1 ? 201 : 200,
        headers: { "Idempotent-Replay": attempts === 1 ? "false" : "true" },
      },
    );
  }
  if (path === "/api/public/v1/runs/") {
    assert.deepEqual([...new URL(request.url).searchParams].sort(), [
      ["metadata[external_id]", "0012"],
      ["ordering", "-created_at,updated_at"],
      ["status", "active"],
      ["status", "completed"],
    ]);
  } else {
    assert.equal(path, "/api/public/v1/automations/");
  }
  return Response.json({ count: 0, next: null, previous: null, results: [] });
};

const client = createTremiClient({
  apiKey: "test-key",
  baseUrl: "https://example.invalid",
  fetch,
});
if (provenance.source_ref === "bootstrap") {
  const { data, response } = await client.GET("/__tremi_sdk_example__/");
  assert.equal(response.status, 200);
  assert.deepEqual(data, { status: "ok" });
} else {
  const filtered = await client.GET("/api/public/v1/runs/", {
    params: {
      query: {
        metadata: { external_id: "0012" },
        ordering: ["-created_at", "updated_at"],
        status: ["active", "completed"],
      },
    },
  });
  assert.equal(filtered.response.status, 200);
  const listed = await client.GET("/api/public/v1/automations/");
  assert.equal(listed.response.status, 200);
  assert.deepEqual(listed.data, {
    count: 0,
    next: null,
    previous: null,
    results: [],
  });

  const startRun = (inputs) =>
    client.POST("/api/public/v1/automations/{automation_id}/runs/", {
      params: {
        path: { automation_id: automation },
        header: { "Idempotency-Key": "tremi-test" },
      },
      body: { inputs },
    });
  const invalid = await startRun({ required_field: null });
  assert.equal(invalid.response.status, 400);
  assert.deepEqual(invalid.error, { inputs: { required_field: ["Required"] } });
  for (const [status, replay] of [
    [201, "false"],
    [200, "true"],
  ]) {
    const accepted = await startRun({});
    assert.equal(accepted.response.status, status);
    assert.equal(accepted.response.headers.get("Idempotent-Replay"), replay);
    assert.equal(accepted.data.id, run);
  }
}
