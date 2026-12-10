# Tremi TypeScript SDK

Build automations and start and inspect runs with the Tremi Automation API from TypeScript. The client uses the Fetch API and provides typed operations, inputs, and responses. Install it in a server-side Node.js 22 or newer application and call your backend from React.

## Install

Download the npm tarball from [Releases](https://github.com/wattson-health/tremi-typescript-sdk/releases) and install it in your project.

```bash
npm install ./wattson-health-tremi-sdk-0.1.0.tgz
```

Replace the filename with your downloaded tarball. While this repository is private, sign in with an account that has read access. To download from a terminal, run `gh auth login`, then use `gh release download v0.1.0 --repo wattson-health/tremi-typescript-sdk --pattern '*.tgz'` with the desired tag.

For a preview, open the **Build SDK preview** run in [WattsonHealth Actions](https://github.com/wattson-health/WattsonHealth/actions) with your app repository access. Download and unzip the TypeScript artifact, or run `gh run download RUN_ID --repo wattson-health/WattsonHealth`. Install the extracted tarball with the same npm command. The preview filename and package version include the source commit. Check its bundled `provenance.json` for the source branch, commit, and schema digest. The bootstrap checkout contains a synthetic test client until the first production sync.

## First API call

Create a read-scoped [organization API key](https://app.tremi.ai/settings/api) and set it as `TREMI_API_KEY` in the server environment. The examples use a package generated from the Tremi production schema.

```ts
import { TremiApiClient } from "@wattson-health/tremi-sdk";

const token = process.env.TREMI_API_KEY;
if (!token) throw new Error("Set TREMI_API_KEY in the server environment");

export const tremi = new TremiApiClient({
  token,
  baseUrl: process.env.TREMI_BASE_URL,
});
const page = await tremi.automations.list({ limit: 10 });
console.log(page.results);
```

The client defaults to `https://app.tremi.ai`. Set `TREMI_BASE_URL=https://api.example.test` with your API origin to use the same SDK against a different deployment.

## Run an automation

Use an enabled automation ID, a key with Read/Run scope, and inputs matching its declared fields. The example assumes the workflow has no required inputs. Store and reuse the same key and body for retries of one logical run.

```ts
const automationId = process.env.TREMI_AUTOMATION_ID;
if (!automationId) throw new Error("Set TREMI_AUTOMATION_ID");

const { data, rawResponse } = await tremi.automations.runsCreate({
  automation_id: automationId,
  "Idempotency-Key": "example-run-unique-per-logical-run",
  inputs: {},
}).withRawResponse();
console.log(rawResponse.status, data.id, rawResponse.headers.get("Idempotent-Replay"));
```

The SDK raises `TremiApiError` for API errors. Inspect `statusCode` and `body` for the HTTP failure and validation details. SDK calls send one attempt by default. See the [SDK method reference](reference.md) and the [Tremi Automation API reference](https://app.tremi.ai/api/public/v1/).

## Use with React

Use this server function from an existing authenticated Next.js route handler after checking the signed-in user's access to the Tremi organization. Return only the fields the UI needs.

```ts
// server/automations.ts
import { tremi } from "@/server/tremi";

export async function listAutomations() {
  const { results } = await tremi.automations.list();
  return results.map(({ id, name }) => ({ id, name }));
}
```

React can fetch your route with `fetch` or its data-fetching library. Keep the Tremi key in server environment variables.

## Package locally

From a checkout with Node.js 22 or newer and Bash:

```bash
npm ci --ignore-scripts
./scripts/build.sh
```

The command builds and install-tests the preview tarball from the checked-in client, then writes it and `provenance.json` under `dist/`. Pull requests run the same build with `./scripts/build.sh check`. Use `./scripts/build.sh --help` for version rules and command examples. To refresh the SDK source, a maintainer runs **Sync production SDKs** from WattsonHealth `main` and merges its generated-code PR. To test a versioned package locally after a production sync, use `./scripts/build.sh package 0.1.0` with your chosen version. To publish it on GitHub, run **Release SDK** from this repository's `main` with an unused version in the same `X.Y.Z` format. The tagged GitHub Release attaches the tested tarball and provenance.

[Apache 2.0 license](LICENSE)
