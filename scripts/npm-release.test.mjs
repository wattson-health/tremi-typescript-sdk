// Exercise npm promotion boundaries with synthetic release assets.
// Run with `node --test scripts/npm-release.test.mjs` without registry credentials.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import {
  checkDigest,
  checkPublish,
  checkRegistryVersion,
  checkRelease,
  checkVersion,
  verifyTarball,
} from "./npm-release.mjs";

const version = "0.1.0";
const repo = "wattson-health/tremi-typescript-sdk";
const name = "@wattson-health/tremi-sdk";
const assetNames = ["wattson-health-tremi-sdk-0.1.0.tgz", "provenance.json"];

test("accepts only stable release versions", () => {
  checkVersion(version);
  for (const value of [
    "",
    "latest",
    "v0.1.0",
    "0.0.0",
    "00.1.0",
    "0.1.0-dev.1",
    "0.1.0\n",
  ]) {
    assert.throws(() => checkVersion(value), /X.Y.Z/);
  }
});

test("requires a published stable release and one uploaded digest per required asset", () => {
  const assets = assetNames.map((asset, index) => ({
    name: asset,
    id: index + 1,
    state: "uploaded",
    digest: `sha256:${"a".repeat(64)}`,
  }));
  const release = {
    tag_name: "v0.1.0",
    draft: false,
    prerelease: false,
    published_at: "2026-01-01",
    assets,
  };
  assert.deepEqual(checkRelease(release, version), assets);
  for (const invalid of [
    { ...release, draft: true },
    { ...release, prerelease: true },
    { ...release, published_at: null },
    { ...release, tag_name: "v0.2.0" },
  ]) {
    assert.throws(() => checkRelease(invalid, version), /published stable/);
  }
  for (const wrongAssets of [
    [],
    [assets[0]],
    [...assets, assets[0]],
    [{ ...assets[0], digest: null }, assets[1]],
  ]) {
    assert.throws(
      () => checkRelease({ ...release, assets: wrongAssets }, version),
      /with a GitHub SHA-256/,
    );
  }
  const bytes = Buffer.from("example");
  checkDigest(bytes, createHash("sha256").update(bytes).digest("hex"));
  assert.throws(() => checkDigest(bytes, "a".repeat(64)), /does not match/);
});

test("checks embedded package metadata and production provenance against the Git tag", (context) => {
  const temp = mkdtempSync(join(tmpdir(), "tremi-npm-release-test-"));
  context.after(() => rmSync(temp, { recursive: true, force: true }));
  const pkg = join(temp, "package");
  mkdirSync(pkg);
  const tarball = join(temp, assetNames[0]);
  const schema = Buffer.from("openapi: 3.1.0\n");
  const manifest = {
    name,
    version: "0.0.0",
    repository: { url: `git+https://github.com/${repo}.git` },
  };
  const provenance = {
    source_ref: "refs/heads/main",
    source_commit: "a".repeat(40),
    schema_sha256: createHash("sha256").update(schema).digest("hex"),
  };

  function pack(metadata, embedded) {
    writeFileSync(join(pkg, "package.json"), JSON.stringify(metadata));
    writeFileSync(join(pkg, "provenance.json"), JSON.stringify(embedded));
    execFileSync("tar", ["-czf", tarball, "-C", temp, "package"]);
  }

  pack({ ...manifest, version }, provenance);
  verifyTarball(tarball, version, provenance, manifest, provenance, schema);
  assert.throws(
    () =>
      verifyTarball(tarball, "0.2.0", provenance, manifest, provenance, schema),
    /metadata/,
  );
  assert.throws(
    () =>
      verifyTarball(
        tarball,
        version,
        provenance,
        manifest,
        provenance,
        Buffer.from("stale"),
      ),
    /schema digest/,
  );
  assert.throws(
    () =>
      verifyTarball(
        tarball,
        version,
        { ...provenance, source_commit: "b".repeat(40) },
        manifest,
        provenance,
        schema,
      ),
    /provenance differ/,
  );
  pack({ ...manifest, version, name: "other" }, provenance);
  assert.throws(
    () =>
      verifyTarball(tarball, version, provenance, manifest, provenance, schema),
    /metadata/,
  );
  const bootstrap = {
    ...provenance,
    source_ref: "bootstrap",
    source_commit: null,
  };
  pack({ ...manifest, version }, bootstrap);
  assert.throws(
    () =>
      verifyTarball(tarball, version, bootstrap, manifest, bootstrap, schema),
    /source branch and commit/,
  );
});

test("the publish gate separates disabled, tokenless and bootstrap publication", () => {
  const env = {
    GITHUB_REPOSITORY: repo,
    GITHUB_EVENT_NAME: "workflow_dispatch",
    GITHUB_REF: "refs/heads/main",
    REGISTRY_PUBLISH_ENABLED: "true",
  };
  checkPublish(env, "publish");
  checkPublish({ ...env, NODE_AUTH_TOKEN: "test-only" }, "publish-bootstrap");
  assert.throws(() => checkPublish(env, "verify"), /requires publish mode/);
  assert.throws(() => checkPublish(env, "publish-bootstrap"), /NPM_TOKEN/);
  assert.throws(
    () => checkPublish({ ...env, NODE_AUTH_TOKEN: "test-only" }, "publish"),
    /without NPM_TOKEN/,
  );
  assert.throws(
    () =>
      checkPublish({ ...env, GITHUB_EVENT_NAME: "pull_request" }, "publish"),
    /manually/,
  );
  assert.throws(
    () => checkPublish({ ...env, GITHUB_REF: "refs/heads/feature" }, "publish"),
    /main branch/,
  );
  assert.throws(
    () =>
      checkPublish({ ...env, REGISTRY_PUBLISH_ENABLED: undefined }, "publish"),
    /ENABLED/,
  );
});

test("an npm version is reusable only when name, version, and tarball integrity agree", () => {
  const published = {
    name,
    version,
    dist: { integrity: "sha512-exact-digest" },
  };
  checkRegistryVersion(published, "sha512-exact-digest", version);
  for (const mismatch of [
    { ...published, name: "other" },
    { ...published, version: "0.2.0" },
    { ...published, dist: {} },
  ]) {
    assert.throws(
      () => checkRegistryVersion(mismatch, "sha512-exact-digest", version),
      /different bytes/,
    );
  }
});
