// Verify or promote a TypeScript SDK tarball from the private GitHub Release.
// `prepare VERSION DIRECTORY` downloads and validates the release assets.
// `publish FILE SHA256 MODE` checks the approved artifact again before uploading.
// Both commands run from the SDK checkout on GitHub-hosted runners.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  appendFileSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { isDeepStrictEqual } from "node:util";

import { checkProvenance } from "./provenance.mjs";

const repository = "wattson-health/tremi-typescript-sdk";
const packageName = "@wattson-health/tremi-sdk";
const registry = "https://registry.npmjs.org/";
const releaseVersion = /^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/;
const npmArgs = [
  "--access",
  "public",
  "--ignore-scripts",
  "--provenance=false",
  `--registry=${registry}`,
];

const digest = (bytes, algorithm = "sha256", encoding = "hex") =>
  createHash(algorithm).update(bytes).digest(encoding);

function command(name, args) {
  return execFileSync(name, args, { maxBuffer: 32 * 1024 * 1024 });
}

const github = (endpoint, options = []) =>
  command("gh", ["api", endpoint, ...options]);
const git = (...args) => command("git", args);

export function checkVersion(version) {
  if (
    typeof version !== "string" ||
    !releaseVersion.test(version) ||
    version === "0.0.0"
  ) {
    throw new Error(
      "Enter a release version in X.Y.Z format greater than 0.0.0.",
    );
  }
}

export function checkRelease(release, version) {
  if (
    release.tag_name !== `v${version}` ||
    release.draft !== false ||
    release.prerelease !== false ||
    !release.published_at
  ) {
    throw new Error("Select a published stable GitHub Release.");
  }
  return [`wattson-health-tremi-sdk-${version}.tgz`, "provenance.json"].map(
    (name) => {
      const matches = release.assets.filter((asset) => asset.name === name);
      if (
        matches.length !== 1 ||
        matches[0].state !== "uploaded" ||
        !Number.isSafeInteger(matches[0].id) ||
        matches[0].id < 1 ||
        !/^sha256:[0-9a-f]{64}$/.test(matches[0].digest ?? "")
      ) {
        throw new Error(
          `Expected one uploaded ${name} asset with a GitHub SHA-256 digest.`,
        );
      }
      return matches[0];
    },
  );
}

export function checkDigest(bytes, expected) {
  if (digest(bytes) !== expected) {
    throw new Error("The release asset SHA-256 does not match.");
  }
}

export function verifyTarball(
  tarball,
  version,
  releaseProvenance,
  taggedManifest,
  taggedProvenance,
  schema,
) {
  const quotedEntry = (file) =>
    JSON.parse(command("tar", ["-xOzf", tarball, `package/${file}`]));
  const manifest = quotedEntry("package.json");
  if (
    manifest.name !== packageName ||
    manifest.version !== version ||
    manifest.repository?.url !== `git+https://github.com/${repository}.git` ||
    manifest.private ||
    manifest.publishConfig ||
    !isDeepStrictEqual(manifest, { ...taggedManifest, version })
  ) {
    throw new Error(
      "The tarball metadata does not match the tagged SDK package.",
    );
  }
  const embedded = quotedEntry("provenance.json");
  if (
    !isDeepStrictEqual(embedded, releaseProvenance) ||
    !isDeepStrictEqual(embedded, taggedProvenance)
  ) {
    throw new Error("The tarball, release and tagged SDK provenance differ.");
  }
  checkProvenance(schema, embedded, true);
}

function checkWorkflow(env) {
  if (
    env.GITHUB_REPOSITORY !== repository ||
    env.GITHUB_EVENT_NAME !== "workflow_dispatch" ||
    env.GITHUB_REF !== "refs/heads/main"
  ) {
    throw new Error(
      "Run Publish to npm manually from the TypeScript SDK main branch.",
    );
  }
}

export function checkPublish(env, mode) {
  checkWorkflow(env);
  if (env.REGISTRY_PUBLISH_ENABLED !== "true") {
    throw new Error(
      "Set REGISTRY_PUBLISH_ENABLED=true in the npm environment before publishing.",
    );
  }
  if (mode === "publish-bootstrap") {
    if (!env.NODE_AUTH_TOKEN?.trim())
      throw new Error(
        "Configure NPM_TOKEN in the npm environment for the first publication.",
      );
  } else if (mode !== "publish" || env.NODE_AUTH_TOKEN?.trim()) {
    throw new Error(
      "Trusted publishing requires publish mode without NPM_TOKEN authentication.",
    );
  }
}

function checkTrustedPublishingCli() {
  const version = command("npm", ["--version"]).toString().trim();
  const [major, minor, patch] = version.split(".").map(Number);
  if (!(
    major > 11 ||
    (major === 11 && (minor > 5 || (minor === 5 && patch >= 1)))
  )) {
    throw new Error("npm trusted publishing requires npm 11.5.1 or newer.");
  }
}

function prepare(version, directory) {
  checkWorkflow(process.env);
  checkVersion(version);
  const release = JSON.parse(
    github(`repos/${repository}/releases/tags/v${version}`),
  );
  const [tarballAsset, provenanceAsset] = checkRelease(release, version);

  const tagCommit = JSON.parse(
    github(`repos/${repository}/commits/refs/tags/v${version}`),
  ).sha;
  if (
    !/^[0-9a-f]{40}$/.test(tagCommit) ||
    release.target_commitish !== tagCommit
  ) {
    throw new Error(
      "The release tag does not match the SDK commit recorded by Release SDK.",
    );
  }
  // Only promote SDK snapshots from main. The publish workflow may be newer than the release.
  if (!/^[0-9a-f]{40}$/.test(process.env.GITHUB_SHA ?? "")) {
    throw new Error("Expected a full SDK main commit SHA.");
  }
  git("merge-base", "--is-ancestor", tagCommit, process.env.GITHUB_SHA);

  function download(asset) {
    const bytes = github(`repos/${repository}/releases/assets/${asset.id}`, [
      "-H",
      "Accept: application/octet-stream",
    ]);
    checkDigest(bytes, asset.digest.slice("sha256:".length));
    return bytes;
  }

  const tarball = resolve(directory, tarballAsset.name);
  mkdirSync(directory, { recursive: true });
  writeFileSync(tarball, download(tarballAsset), { flag: "wx" });
  verifyTarball(
    tarball,
    version,
    JSON.parse(download(provenanceAsset)),
    JSON.parse(git("show", `${tagCommit}:package.json`)),
    JSON.parse(git("show", `${tagCommit}:provenance.json`)),
    git("show", `${tagCommit}:openapi.yml`),
  );
  // The offline dry run parses and packs the same tarball form used by the live
  // command. It has no registry credentials or access to GitHub OIDC.
  execFileSync(
    "npm",
    ["publish", tarball, "--dry-run", "--offline", ...npmArgs],
    {
      cwd: dirname(tarball),
      stdio: "inherit",
    },
  );
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    `asset=${tarballAsset.name}\nsha256=${tarballAsset.digest.slice("sha256:".length)}\n`,
  );
  console.log(
    `Verified v${version} at ${tagCommit} with ${tarballAsset.digest}.`,
  );
}

export function checkRegistryVersion(published, expectedIntegrity, version) {
  if (
    published.name !== packageName ||
    published.version !== version ||
    published.dist?.integrity !== expectedIntegrity
  ) {
    throw new Error(
      `npm already reports different bytes for ${packageName}@${version}.`,
    );
  }
}

async function promote(file, expectedSha, mode, version) {
  checkPublish(process.env, mode);
  checkVersion(version);
  const bytes = readFileSync(file);
  checkDigest(bytes, expectedSha);
  const integrity = `sha512-${digest(bytes, "sha512", "base64")}`;
  const endpoint = new URL(`@wattson-health%2ftremi-sdk/${version}`, registry);
  async function alreadyPublished() {
    const response = await fetch(endpoint, {
      signal: AbortSignal.timeout(15_000),
    });
    if (response.status === 404) return false;
    if (!response.ok)
      throw new Error(
        `npm version lookup failed with HTTP ${response.status}.`,
      );
    checkRegistryVersion(await response.json(), integrity, version);
    console.log(
      `npm already has these exact bytes for ${packageName}@${version}.`,
    );
    return true;
  }
  if (await alreadyPublished()) return;

  if (mode === "publish-bootstrap") {
    const pkg = await fetch(new URL("@wattson-health%2ftremi-sdk", registry), {
      signal: AbortSignal.timeout(15_000),
    });
    if (pkg.ok)
      throw new Error(
        "This npm package exists. Use publish with trusted publishing.",
      );
    if (pkg.status !== 404)
      throw new Error(`npm package lookup failed with HTTP ${pkg.status}.`);
  } else {
    checkTrustedPublishingCli();
  }

  const env = { ...process.env };
  if (mode === "publish-bootstrap") {
    // Use only the scoped bootstrap token during the first upload. npm would
    // otherwise try a trusted-publisher exchange before using the token.
    delete env.ACTIONS_ID_TOKEN_REQUEST_URL;
    delete env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;
    delete env.NPM_ID_TOKEN;
  }
  try {
    execFileSync("npm", ["publish", resolve(file), ...npmArgs], {
      cwd: dirname(resolve(file)),
      env,
      stdio: "inherit",
    });
  } catch (error) {
    // Reconcile a retry or an ambiguous response from npm before reporting failure.
    if (!(await alreadyPublished())) throw error;
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const [, , action, ...args] = process.argv;
  if (action === "prepare" && args.length === 2) prepare(...args);
  else if (action === "publish" && args.length === 4) await promote(...args);
  else
    throw new Error(
      "Usage: npm-release.mjs prepare VERSION DIRECTORY | publish FILE SHA256 MODE VERSION",
    );
}
