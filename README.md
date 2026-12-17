<a href="https://tremi.ai">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/logo-lockup-dark.svg">
    <img src="./assets/logo-lockup-light.svg" alt="Tremi" width="164">
  </picture>
</a>

# Tremi TypeScript SDK

Use the typed TypeScript client to build automations, start runs, and track results on the [Tremi automation platform](https://tremi.ai).

**[Download TypeScript tarball (v0.1.0)](https://github.com/wattson-health/tremi-typescript-sdk/releases/download/v0.1.0/wattson-health-tremi-sdk-0.1.0.tgz)** · [All releases](https://github.com/wattson-health/tremi-typescript-sdk/releases)

Requires Node.js 22 or later. While this repository is private, sign in to GitHub with repository access to download the tarball.

[Automation API](https://app.tremi.ai/api/public/v1/) · [SDK method reference](reference.md)

## First API call

In a server-side project that already has the SDK available, create a key with **Read** scope in [Tremi API settings](https://app.tremi.ai/settings/api). Set `TREMI_API_KEY` in the server environment and keep it out of source control.

```ts
import { TremiApiClient } from "@wattson-health/tremi-sdk";

const token = process.env.TREMI_API_KEY;
if (!token) throw new Error("Set TREMI_API_KEY in the server environment");

const tremi = new TremiApiClient({ token });
const page = await tremi.automations.list({ limit: 5 });
for (const automation of page.results) {
  console.log(automation.id, automation.name);
}
```

## Use with React

Create the client in a server-only module. In an authenticated route handler, check the signed-in user's access to the Tremi organization and return only the fields the UI needs, such as each automation's ID and name. Fetch that route from React. Keep `TREMI_API_KEY` in the server environment and out of the browser bundle.

## Run an automation

Use a key with **Read/Run** scope, an enabled automation ID, and the automation's declared inputs. The empty inputs below apply to an automation with no required inputs. Generate and store an idempotency key for each logical run. On retry, reuse that key and the same request body.

```ts
const automationId = process.env.TREMI_AUTOMATION_ID;
const idempotencyKey = process.env.TREMI_RUN_IDEMPOTENCY_KEY;
if (!automationId || !idempotencyKey) {
  throw new Error("Set TREMI_AUTOMATION_ID and TREMI_RUN_IDEMPOTENCY_KEY");
}

const run = await tremi.automations.runsCreate({
  automation_id: automationId,
  "Idempotency-Key": idempotencyKey,
  inputs: {},
});
console.log(run.id);
```

To read the run's status, pass the returned ID as `run_id` to `tremi.runs.retrieve`.

## Resource events

The SDK source includes [resource event streams](reference.md#resource-events). These streams are unreleased. With v0.1.0, read run status and other resource changes through the REST methods.

[Apache 2.0 license](LICENSE) · [Maintainer build notes](MAINTAINERS.md)
