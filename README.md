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

Create a read-scoped [organization API key](https://app.tremi.ai/settings/api) and set it as `TREMI_API_KEY` in the server environment. The examples use a package generated from a Tremi API schema.

```ts
import { createTremiClient } from "@wattson-health/tremi-sdk";

const apiKey = process.env.TREMI_API_KEY;
if (!apiKey) throw new Error("Set TREMI_API_KEY in the server environment");

export const tremi = createTremiClient({ apiKey, baseUrl: process.env.TREMI_BASE_URL });

const { data, response } = await tremi.GET("/api/public/v1/automations/");
if (!response.ok) throw new Error(`Tremi returned HTTP ${response.status}`);
console.log(data?.results);
```

## Run an automation

Use an enabled automation ID, a key with Read/Run scope, and inputs matching its declared fields. Store and reuse the same idempotency key and body when retrying one logical run.

```ts
const { data, response } = await tremi.POST(
  "/api/public/v1/automations/{automation_id}/runs/",
  {
    params: {
      path: { automation_id: "YOUR_AUTOMATION_ID" },
      header: { "Idempotency-Key": "example-run-unique-per-logical-run" },
    },
    body: { inputs: {} },
  },
);
console.log(response.status, data?.id, response.headers.get("Idempotent-Replay"));
```

See the [Tremi Automation API reference](https://app.tremi.ai/api/public/v1/) for input shapes and required scopes.

## Use with React

Use this server function from an existing authenticated Next.js route handler after checking the signed-in user's access to the Tremi organization. Return only the fields the UI needs.

```ts
// server/automations.ts
import { tremi } from "@/server/tremi";

export async function listAutomations() {
  const { data } = await tremi.GET("/api/public/v1/automations/");
  if (!data) return Response.json({ message: "Couldn't load automations" }, { status: 502 });

  return Response.json(data.results.map(({ id, name }) => ({ id, name })));
}
```

React can fetch `/api/automations` with `fetch` or its data-fetching library. Keep the Tremi key in server environment variables.

## Generate and build

From a checkout with Node.js 22 or newer and Bash:

```bash
npm ci
./scripts/build.sh generate openapi.yml
./scripts/build.sh package
```

`package` writes and install-tests the tarball under `dist/`. To test a different schema, run `./scripts/build.sh generate /path/to/public-openapi-schema.yml APP_SHA refs/heads/my-branch` before packaging. Use a 40-character WattsonHealth commit SHA. Check `provenance.json` and the generated changes before committing.

Pull requests run the same generator and package checks. Maintainers can run **Release SDK** from `main` with an unused `X.Y.Z` version after merging a production sync PR. The workflow tags the SDK commit and attaches its tested tarball and provenance.

[Apache 2.0 license](LICENSE)
