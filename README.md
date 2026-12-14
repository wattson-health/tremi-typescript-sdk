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

Use a release or WattsonHealth preview that supports environment-aware keys
and connect to a server that returns organization environment metadata.
Create a Read key in **Settings → API access** in the Tremi environment you
want to use. Set it as `TREMI_API_KEY` in the server environment.

```ts
import { TremiApiClient } from "@wattson-health/tremi-sdk";

const token = process.env.TREMI_API_KEY;
if (!token) throw new Error("Set TREMI_API_KEY in the server environment");

export const tremi = new TremiApiClient({ token });
const organization = await tremi.organization.retrieve();
console.log(organization.name, organization.environment.app_url);
```

| Key prefix    | Default API origin        |
| ------------- | ------------------------- |
| `wk_local_`   | `http://localhost:8000`   |
| `wk_staging_` | `https://staging.tremi.ai` |
| `wk_live_`    | `https://app.tremi.ai`     |

The SDK uses these origins for REST and WebSocket connections. Staging and
production keys accept only their canonical API origins. SDK requests carrying
credentials stop at redirects. The organization response includes the deployment
name in `environment.name` and the Tremi frontend URL in `environment.app_url`.
Locally, the frontend normally runs on port 3000 and the API on port 8000. Use
the app URL to build links for people to open in Tremi.

Existing keys in the `wk_{identifier}_{secret}` format still authenticate.
They default to production in the SDK. Pass the intended API origin for a
legacy key issued elsewhere. Rotate a legacy key in its workspace to upgrade
it to the new format. Older SDK versions require an explicit origin when
connecting to development or staging, even with a new key.

### Use a different local API origin

For a local key, pass the origin of the Django server you want to use. HTTP
is allowed for loopback hosts. Use HTTPS for other hosts, including tunnels,
and supply the origin without a path, query string or fragment.

```ts
const localClient = new TremiApiClient({
  token,
  baseUrl: "http://127.0.0.1:8001",
});
console.log((await localClient.organization.retrieve()).name);
```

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

## Watch resource changes

Use an SDK release that supports resource events or a WattsonHealth preview
build with the event stream enabled. Pass the same organization API key
to `TremiApiClient` that you use for REST. A Read key receives events for readable
resources such as runs and actions. Configuration, connection, and configured
capability events require Read/Run/Create. Organization and object-level access
rules apply to every event.

Node.js 22 or newer uses its native WebSocket. A browser or Chrome extension can
use the same client with a key entered by the caller. Keep that key in memory
for the active client. Never embed a shared organization key in shipped
JavaScript or bundle it with an extension. For external browser origins, the
client omits cookies on public resource reads. Use a backend you control for
cross-origin write operations.

This example refreshes the visible list and the open run on initial connection
and reconnect. An event without an ID may affect the collection. Check `id`
before using it for a detail request. The request counters let a newer read
replace an older in-flight read even when responses arrive out of order.

```ts
import { TremiApiClient } from "@wattson-health/tremi-sdk";

export function watchRuns(tremi: TremiApiClient, openRunId: string) {
  let listRequest = 0;
  let runRequest = 0;

  async function refreshList() {
    const request = ++listRequest;
    const page = await tremi.runs.list({ limit: 25 });
    if (request === listRequest) console.log(page.results);
  }

  async function refreshRun() {
    const request = ++runRequest;
    const run = await tremi.runs.retrieve({ run_id: openRunId });
    if (request === runRequest) console.log(run);
  }

  async function refreshVisible() {
    await Promise.all([refreshList(), refreshRun()]);
  }

  const unsubscribe = tremi.events.onEvent(
    (event) => {
      if (event.resource !== "runs") return;
      if (event.id === undefined || event.id === openRunId) return refreshVisible();
      return refreshList();
    },
    { onReady: refreshVisible, onError: console.error },
  );

  return () => {
    ++listRequest;
    ++runRequest;
    unsubscribe();
  };
}
```

Call the returned function when the view closes. A client shares one socket
among its listeners, and each listener filters events locally. The socket
closes when the last listener unsubscribes. Call `tremi.events.close()` to
shut down the event stream explicitly.

The SDK reconnects after transient failures using backoff and jitter. Every
authenticated connection calls `onReady`, so refresh the lists and known IDs
your application is showing. Events are best-effort signals to read current
state. An invalid, expired, revoked, or rotated key stops automatic retries and
reports a `TremiEventError` through `onError`. Use a current key to resume.
See the [Tremi Automation API reference](https://app.tremi.ai/api/public/v1/).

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

## npm publishing

**Publish to npm** promotes an existing stable GitHub Release. For version
`0.1.0` it downloads the tarball attached to `v0.1.0`, verifies its digest
and metadata against the tagged SDK commit, and uses those exact bytes. With
repository read access, download and install the private GitHub Release as
described above. Publishing the package to npm makes the package public.

### Verify a release

From **Actions → Publish to npm**, select `main`, enter the release version
without the `v` prefix, and leave mode set to `verify`. This runs an offline
npm publish dry run without using npm credentials.

```bash
gh workflow run publish-npm.yml -R wattson-health/tremi-typescript-sdk --ref main -f version=0.1.0
```

### Publish the first version

1. Create or sign in to an npm account with two-factor authentication and
   permission to create packages under the npm `@wattson-health` scope.
2. In the SDK repo's Actions settings, create the `npm` environment and
   restrict its deployment branch to `main`. In that environment, set the
   variable `REGISTRY_PUBLISH_ENABLED` to `true` only when ready to publish.
3. Create a short-lived granular access token with read/write access limited
   to that npm scope and **Bypass two-factor authentication** enabled for
   automated publishing. Add it as the environment secret `NPM_TOKEN`.
4. Run the workflow with `mode=publish-bootstrap` and the desired release
   version. The workflow publishes `@wattson-health/tremi-sdk` with public
   access. Check the public package version and tarball integrity.

```bash
gh workflow run publish-npm.yml -R wattson-health/tremi-typescript-sdk --ref main -f version=0.1.0 -f mode=publish-bootstrap
```

See [npm scoped package publishing](https://docs.npmjs.com/creating-and-publishing-scoped-public-packages/) and
[npm granular access tokens](https://docs.npmjs.com/creating-and-viewing-access-tokens/).

### Publish later versions with OpenID Connect

In the npm package's trusted publisher settings, choose GitHub Actions and
enter owner `wattson-health`, repository `tremi-typescript-sdk`, workflow
`publish-npm.yml`, and environment `npm`. Select the `npm publish` permission.
Configure the connection close to the next release so npm can validate it
within its two-day window. Once the first release finishes, remove the
`NPM_TOKEN` secret and revoke the token.

```bash
gh workflow run publish-npm.yml -R wattson-health/tremi-typescript-sdk --ref main -f version=0.2.0 -f mode=publish
```

The workflow uses GitHub's short-lived identity to authenticate. The npm
provenance feature requires a public repository. This workflow retains the SDK
provenance inside the tarball and omits the npm attestation. Turn the
environment variable off when public publishing should be disabled.

See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).

[Apache 2.0 license](LICENSE)
