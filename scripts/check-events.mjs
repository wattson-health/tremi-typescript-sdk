/** Exercise the published watcher against the installed SDK with controlled responses. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  setImmediate as tick,
  setTimeout as sleep,
} from "node:timers/promises";

import { TremiApiClient, TremiEvents } from "@wattson-health/tremi-sdk";
import schema from "@wattson-health/tremi-sdk/public-events-schema.json" with { type: "json" };
import {
  isAuthenticateFrame,
  isServerFrame,
} from "./node_modules/@wattson-health/tremi-sdk/build/esm/events-protocol.mjs";
import { watchRuns } from "./events-examples/watch-runs.js";

const fixtures = JSON.parse(
  readFileSync(new URL("./events-fixtures.json", import.meta.url), "utf8"),
);
for (const { direction, frame, valid, name } of fixtures) {
  const validate = direction === "client" ? isAuthenticateFrame : isServerFrame;
  assert.equal(validate(frame), valid, name);
}

const id = "00000000-0000-4000-8000-000000000001";
const { keys } = JSON.parse(
  readFileSync(new URL("./environment-fixtures.json", import.meta.url), "utf8"),
);
const key = keys.local;
const event = { type: "resource.changed", resource: "runs" };
const sockets = [];
const requests = [];
const outputs = [];
let state = "A";
let expectedKey = key;
let socketAttempts = 0;
let expectedUrl = "ws://127.0.0.1/ws/api/public/v1/events/";

class TestSocket extends EventTarget {
  static CLOSING = 2;
  readyState = 0;
  sent = [];

  constructor(url) {
    super();
    socketAttempts++;
    this.url = url.toString();
    assert.equal(this.url, expectedUrl);
    sockets.push(this);
    queueMicrotask(() => {
      if (this.readyState === 0) {
        this.readyState = 1;
        this.dispatchEvent(new Event("open"));
      }
    });
  }

  send(text) {
    this.sent.push(JSON.parse(text));
    assert.deepEqual(this.sent, [
      { type: "authenticate", api_key: expectedKey },
    ]);
    this.frame({ type: "ready", version: 1 });
  }

  frame(frame) {
    this.dispatchEvent(
      new MessageEvent("message", { data: JSON.stringify(frame) }),
    );
  }

  close(code = 1000) {
    this.readyState = 3;
    const event = new Event("close");
    Object.defineProperty(event, "code", { value: code });
    this.dispatchEvent(event);
  }
}

async function waitFor(condition) {
  const deadline = Date.now() + 5000;
  while (!condition()) {
    if (Date.now() >= deadline)
      throw new Error("Timed out waiting for SDK events");
    await tick();
  }
}

function result(marker) {
  return {
    id,
    status: "pending",
    pursuit_status: "pending",
    recipient: {
      contact_names: [],
      contact_name_fallback: null,
      phone_number: null,
      email: null,
    },
    metadata: { marker },
    acknowledgment: {
      can_acknowledge: false,
      has_action_failures: false,
      requires_duplicate_confirmation: false,
    },
    action_controls: {
      has_in_flight: false,
      can_resume_review: false,
      review_action_id: null,
    },
  };
}

function fetchFixture(rawUrl, init) {
  const url = new URL(rawUrl);
  assert.equal(init.credentials, "omit");
  assert.equal(new Headers(init.headers).get("Authorization"), `Bearer ${key}`);
  const marker = state;
  const list = url.pathname === "/api/public/v1/runs/";
  if (!list) assert.equal(url.pathname, `/api/public/v1/runs/${id}/`);
  const run = result(marker);
  const body = list
    ? { count: 1, next: null, previous: null, results: [run] }
    : run;
  return new Promise((resolve) => {
    const complete = () => resolve(Response.json(body));
    requests.push({ marker, complete });
    if (marker !== "A") complete();
  });
}

async function checkTerminalFailures() {
  const failures = [];
  let supplierCalls = 0;
  const clients = [
    new TremiApiClient({ token: key, baseUrl: "malformed URL" }),
    new TremiApiClient({
      token: async () => {
        supplierCalls++;
        throw new Error("provider failed");
      },
      baseUrl: "http://127.0.0.1",
    }),
  ];
  const originalRandom = Math.random;
  Math.random = () => 0;
  try {
    for (const source of clients)
      source.events.onEvent(() => {}, {
        onError: (error) => failures.push(error.code),
      });
    await waitFor(() => failures.length >= 2);
    await sleep(20);
    assert.deepEqual(failures.sort(), ["invalid_message", "unavailable"]);
    assert.equal(supplierCalls, 1);
  } finally {
    Math.random = originalRandom;
    clients.forEach((source) => source.events.close());
  }
}

async function checkReentrantListeners() {
  const source = new TremiApiClient({
    token: () => expectedKey,
    baseUrl: "http://127.0.0.1",
  });
  const originalFailures = [];
  const replacementFailures = [];
  let replacementReady = false;
  try {
    const dropFirst = source.events.onEvent(() => {}, {
      onError: () => {
        dropFirst();
        expectedKey = key.slice(0, -1) + "z";
        source.events.onEvent(() => {}, {
          onReady: () => {
            replacementReady = true;
          },
          onError: (error) => replacementFailures.push(error.code),
        });
      },
    });
    const dropSecond = source.events.onEvent(() => {}, {
      onError: (error) => originalFailures.push(error.code),
    });
    await waitFor(() => sockets.at(-1)?.readyState === 1);
    sockets.at(-1).close(4401);
    await waitFor(() => replacementReady);
    assert.deepEqual(originalFailures, ["authentication_failed"]);
    assert.deepEqual(replacementFailures, []);
    dropSecond();
    assert.equal(sockets.at(-1).readyState, 1);
  } finally {
    source.events.close();
    expectedKey = key;
  }
}

async function checkOrganization() {
  if (!schema.$defs.PublicResourceName.enum.includes("organization")) return;
  const id = "00000000-0000-4000-8000-000000000002";
  const organization = {
    id,
    name: "Example Workspace",
    timezone: "UTC",
    environment: { name: "local", app_url: "http://localhost:3000" },
    access_key: { name: "Reader", scope: "read", expires_at: null },
  };
  let reads = 0;
  let joins = 0;
  const received = [];
  const source = new TremiApiClient({
    token: key,
    baseUrl: "http://127.0.0.1",
    fetch: async (url, options) => {
      assert.equal(new URL(url).pathname, "/api/public/v1/organization/");
      assert.equal(
        new Headers(options.headers).get("Authorization"),
        `Bearer ${key}`,
      );
      reads++;
      return Response.json(organization);
    },
  });
  try {
    assert.equal(reads, 0);
    source.events.onEvent((frame) => received.push(frame), {
      onReady: () => joins++,
    });
    await waitFor(() => joins === 1);
    assert.deepEqual(await source.organization.retrieve(), organization);
    sockets.at(-1).close(1012);
    await waitFor(() => joins === 2);
    sockets
      .at(-1)
      .frame({ type: "resource.changed", resource: "organization", id });
    await waitFor(() => received.length === 1);
    assert.equal(reads, 1);
    assert.equal(received[0].id, id);
    assert.deepEqual(await source.organization.retrieve(), organization);
    assert.equal(reads, 2);
  } finally {
    source.events.close();
  }
}

async function checkEnvironmentReconnect() {
  let calls = 0;
  let joins = 0;
  let failure;
  const before = socketAttempts;
  const source = new TremiApiClient({
    // The production key can open the default feed. A changed key from a
    // different deployment fails before the reconnect opens any socket.
    token: async () => (++calls === 1 ? keys.live : keys.staging),
  });
  expectedKey = keys.live;
  expectedUrl = "wss://app.tremi.ai/ws/api/public/v1/events/";
  try {
    source.events.onEvent(() => {}, {
      onReady: () => joins++,
      onError: (error) => (failure = error.code),
    });
    await waitFor(() => joins === 1);
    sockets.at(-1).close(1012);
    await waitFor(() => failure === "invalid_message");
    assert.equal(calls, 2);
    assert.equal(socketAttempts, before + 1);
  } finally {
    source.events.close();
    expectedKey = key;
    expectedUrl = "ws://127.0.0.1/ws/api/public/v1/events/";
  }
}

async function checkExplicitOrigin() {
  const baseUrl = "https://developer.example.test";
  expectedUrl = "wss://developer.example.test/ws/api/public/v1/events/";
  try {
    for (const label of ["live", "staging", "local"]) {
      let joined = false;
      expectedKey = keys[label];
      const source = new TremiApiClient({ token: keys[label], baseUrl });
      try {
        source.events.onEvent(() => {}, { onReady: () => (joined = true) });
        await waitFor(() => joined);
      } finally {
        source.events.close();
      }
    }
  } finally {
    expectedKey = key;
    expectedUrl = "ws://127.0.0.1/ws/api/public/v1/events/";
  }
}

async function checkRejectedCredentials() {
  const baseUrl = "https://developer.example.test";
  const before = socketAttempts;
  for (const [label, origin] of [
    ...[
      "unprefixed",
      "opaque",
      "unknown",
      "leading_space",
      "leading_nbsp",
      "double_bearer",
    ].map((label) => [label, baseUrl]),
    ["staging", undefined],
    ["local", undefined],
    ["local", "https://app.tremi.ai.:444"],
    ["staging", "https://app.tremi.ai"],
    ["live", ""],
  ]) {
    const token = keys[label];
    for (const events of [
      new TremiApiClient({ token, baseUrl: origin }).events,
      new TremiEvents(
        async () => origin,
        async () => token,
      ),
    ]) {
      let failed = false;
      try {
        events.onEvent(() => {}, { onError: () => (failed = true) });
        await waitFor(() => failed);
        assert.equal(socketAttempts, before);
      } finally {
        events.close();
      }
    }
  }
}

const original = globalThis.WebSocket;
const log = console.log;
const client = new TremiApiClient({
  token: key,
  baseUrl: "http://127.0.0.1",
  fetch: fetchFixture,
});
globalThis.WebSocket = TestSocket;
console.log = (value) =>
  outputs.push((Array.isArray(value) ? value[0] : value).metadata.marker);
try {
  const unsubscribe = watchRuns(client, id);
  await waitFor(() => requests.length === 2);
  state = "B";
  sockets[0].frame({ ...event, id });
  await waitFor(() => outputs.length === 2);
  requests
    .filter(({ marker }) => marker === "A")
    .forEach(({ complete }) => complete());
  // Allow both older HTTP response bodies to be consumed.
  for (let turn = 0; turn < 10; turn++) await tick();
  assert.deepEqual(outputs, ["B", "B"]);
  state = "C";
  sockets[0].frame(event);
  await waitFor(() => outputs.length === 4);
  assert.deepEqual(outputs.slice(2), ["C", "C"]);
  state = "D";
  sockets[0].close(1012);
  await waitFor(() => outputs.length === 6);
  assert.deepEqual(outputs.slice(4), ["D", "D"]);
  assert.deepEqual(
    sockets.map((socket) => socket.sent.length),
    [1, 1],
  );
  unsubscribe();
  assert.equal(sockets[1].readyState, 3);

  let resolveToken;
  const pending = new TremiApiClient({
    token: () =>
      new Promise((resolve) => {
        resolveToken = resolve;
      }),
    baseUrl: "http://127.0.0.1",
  });
  const cancel = pending.events.onEvent(() => {});
  await waitFor(() => resolveToken !== undefined);
  cancel();
  resolveToken(key);
  await tick();
  assert.equal(sockets.length, 2);
  await checkTerminalFailures();
  await checkReentrantListeners();
  await checkOrganization();
  await checkEnvironmentReconnect();
  await checkExplicitOrigin();
  await checkRejectedCredentials();
} finally {
  client.events.close();
  globalThis.WebSocket = original;
  console.log = log;
}
