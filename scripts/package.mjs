// Invoked by build.sh, SDK CI, and the WattsonHealth preview workflow after
// npm ci. An optional X.Y.Z argument requests a release from synced main
// source. Checks provenance, compiles both module formats, stamps package
// metadata on a copy, and installs and tests the tarball in a fresh Node
// project. Writes the verified tarball and provenance to dist/.
import { execFileSync } from "node:child_process";
import {
  cp,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { resolve } from "node:path";

import { checkProvenance, root } from "./provenance.mjs";

// Fern emits version literals in both transports. Stamp only the files being packed.
async function setSdkHeaderVersion(packageDir, version) {
  for (const [format, extension] of [
    ["cjs", "js"],
    ["esm", "mjs"],
  ]) {
    for (const module of ["Client", "http/transport/request-builder"]) {
      const file = resolve(
        packageDir,
        "build",
        format,
        `${module}.${extension}`,
      );
      let text = await readFile(file, "utf8");
      const headers = [
        /(["']X-Fern-SDK-Version["'](?:\s*:\s*|\s*,\s*value:\s*)["'])[^"'\n]+(["'])/g,
        /(["']User-Agent["'](?:\s*:\s*|\s*,\s*value:\s*)["']@wattson-health\/tremi-sdk\/)[^"'\n]+(["'])/g,
      ];
      for (const header of headers) {
        if ([...text.matchAll(header)].length !== 1) {
          throw new Error(`Missing or ambiguous Fern SDK header in ${module}.`);
        }
        text = text.replace(
          header,
          (_match, opening, closing) => opening + version + closing,
        );
      }
      await writeFile(file, text);
    }
  }
}

const [, , releaseVersion] = process.argv;
if (
  releaseVersion !== undefined &&
  (!/^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/.test(
    releaseVersion,
  ) ||
    releaseVersion === "0.0.0")
) {
  throw new Error("Use a release version in X.Y.Z format greater than 0.0.0.");
}

const provenance = JSON.parse(
  await readFile(resolve(root, "provenance.json"), "utf8"),
);
checkProvenance(
  await readFile(resolve(root, "openapi.yml")),
  provenance,
  releaseVersion !== undefined,
);
const version =
  releaseVersion ??
  (provenance.source_commit
    ? `0.0.0-preview.g${provenance.source_commit}`
    : "0.0.0");

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
await rm(resolve(root, "build"), { recursive: true, force: true });
execFileSync(npm, ["run", "build"], { cwd: root, stdio: "inherit" });

const temp = await mkdtemp(resolve(tmpdir(), "tremi-typescript-package-"));
try {
  const packageDir = resolve(temp, "package");
  const artifacts = resolve(temp, "artifacts");
  const consumer = resolve(temp, "consumer");
  await Promise.all([packageDir, artifacts, consumer].map((dir) => mkdir(dir)));
  for (const file of [
    "build",
    "README.md",
    "LICENSE",
    "provenance.json",
    "reference.md",
  ]) {
    await cp(resolve(root, file), resolve(packageDir, file), {
      recursive: true,
    });
  }
  await setSdkHeaderVersion(packageDir, version);
  const manifest = JSON.parse(
    await readFile(resolve(root, "package.json"), "utf8"),
  );
  manifest.version = version;
  await writeFile(
    resolve(packageDir, "package.json"),
    JSON.stringify(manifest, null, 2) + "\n",
  );
  execFileSync(
    npm,
    ["pack", "--ignore-scripts", "--pack-destination", artifacts],
    {
      cwd: packageDir,
      stdio: "inherit",
    },
  );
  const [tarball] = (await readdir(artifacts)).filter((file) =>
    file.endsWith(".tgz"),
  );

  await writeFile(
    resolve(consumer, "package.json"),
    '{"private":true,"type":"module"}\n',
  );
  await cp(
    resolve(root, "scripts/check-installed.mjs"),
    resolve(consumer, "check-installed.mjs"),
  );
  execFileSync(
    npm,
    [
      "install",
      "--ignore-scripts",
      "--no-package-lock",
      "--no-audit",
      "--no-fund",
      resolve(artifacts, tarball),
    ],
    { cwd: consumer, stdio: "inherit" },
  );
  execFileSync(process.execPath, [resolve(consumer, "check-installed.mjs")], {
    cwd: consumer,
    stdio: "inherit",
  });
  execFileSync(
    process.execPath,
    [
      "-e",
      'if (!require("@wattson-health/tremi-sdk").TremiApiClient) process.exit(1)',
    ],
    { cwd: consumer, stdio: "inherit" },
  );
  const moduleImport =
    'import { TremiApiClient } from "@wattson-health/tremi-sdk";';
  const sample =
    provenance.source_ref === "bootstrap"
      ? "client.example.syntheticSdkProbe()"
      : "client.automations.list({ limit: 2 })";
  await writeFile(
    resolve(consumer, "check-types.ts"),
    `${moduleImport}
const client = new TremiApiClient({ token: "test-key" });
void ${sample};
// @ts-expect-error The generated client only exposes schema operations.
void client.missingOperation();
`,
  );
  execFileSync(
    process.execPath,
    [
      resolve(root, "node_modules/typescript/bin/tsc"),
      "--noEmit",
      "--strict",
      "--target",
      "ES2022",
      "--module",
      "NodeNext",
      "check-types.ts",
    ],
    { cwd: consumer, stdio: "inherit" },
  );

  const output = resolve(root, "dist");
  await mkdir(output, { recursive: true });
  await cp(resolve(artifacts, tarball), resolve(output, tarball));
  await cp(
    resolve(root, "provenance.json"),
    resolve(output, "provenance.json"),
  );
} finally {
  await rm(temp, { recursive: true, force: true });
}
