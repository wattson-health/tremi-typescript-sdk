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

import { createHash } from "node:crypto";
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

// Fern's TypeScript JSDoc uses required fields in isolation and can emit
// cases with no valid field combination. Replace only usage blocks on the
// package copy using the same verified samples as the reference.
async function checkManagedExamples(packageDir, { replace = false } = {}) {
  const reference = await readFile(resolve(packageDir, "reference.md"), "utf8");
  const samples = new Map();
  const references =
    /^```typescript\n(await client\.ai\.(\w+)\([\s\S]*?)\n```$/gm;
  for (const [, sample, method] of reference.matchAll(references)) {
    if (samples.has(method) || sample.includes("*/"))
      throw new Error(`Ambiguous or unsafe SDK example for ai.${method}.`);
    samples.set(method, sample);
  }
  // The template also packages bootstrap and older previews.
  if (!samples.has("operationMatch") || samples.has("match")) return;

  const examples =
    /^( *\* @example\n)( *\* {5})await client\.ai\.(\w+)\([^\n]*\n(?: *\* [^\n]*\n)*(?= *\*\/\n *(?:async )?\3\()/gm;
  for (const file of [
    "cjs/Client.js",
    "cjs/Client.d.ts",
    "esm/Client.mjs",
    "esm/Client.d.mts",
  ]) {
    const [format, name] = file.split("/");
    const path = resolve(
      packageDir,
      "build",
      format,
      "api/resources/ai/client",
      name,
    );
    const text = await readFile(path, "utf8");
    const seen = new Set();
    const checked = text.replace(examples, (_, tag, prefix, method) => {
      const sample = samples.get(method);
      if (!sample || seen.has(method))
        throw new Error(`Unexpected SDK example for ai.${method} in ${file}.`);
      seen.add(method);
      return (
        tag +
        sample
          .split("\n")
          .map((line) => prefix + line + "\n")
          .join("")
      );
    });
    if (seen.size !== samples.size)
      throw new Error(
        `Some verified managed examples were missing from ${file}.`,
      );
    if (replace) await writeFile(path, checked);
    else if (checked !== text)
      throw new Error(
        `The installed managed examples differ from the reference in ${file}.`,
      );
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
const eventsSchema = await readFile(
  resolve(root, "public-events-schema.json"),
).catch((error) => {
  if (error.code === "ENOENT") return;
  throw error;
});
if (
  (eventsSchema && createHash("sha256").update(eventsSchema).digest("hex")) !==
  provenance.events_schema_sha256
) {
  throw new Error(
    "Events schema digest differs from the recorded SDK provenance.",
  );
}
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
  if (eventsSchema)
    await writeFile(
      resolve(packageDir, "public-events-schema.json"),
      eventsSchema,
    );
  await setSdkHeaderVersion(packageDir, version);
  await checkManagedExamples(packageDir, { replace: true });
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
  for (const file of [
    "check-installed.mjs",
    "check-environment.mjs",
    "environment-fixtures.json",
  ]) {
    await cp(resolve(root, "scripts", file), resolve(consumer, file));
  }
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
  await checkManagedExamples(
    resolve(consumer, "node_modules/@wattson-health/tremi-sdk"),
  );
  execFileSync(process.execPath, [resolve(consumer, "check-installed.mjs")], {
    cwd: consumer,
    stdio: "inherit",
  });
  for (const condition of [[], ["--conditions=tremi-https-only"]]) {
    for (const format of [[], ["--commonjs"]]) {
      execFileSync(
        process.execPath,
        [
          ...condition,
          resolve(consumer, "check-environment.mjs"),
          ...format,
          ...(condition.length ? ["--https-only"] : []),
        ],
        { cwd: consumer, stdio: "inherit" },
      );
    }
  }
  const moduleImport =
    'import { TremiApiClient } from "@wattson-health/tremi-sdk";';
  const sample =
    provenance.source_ref === "bootstrap"
      ? "client.example.syntheticSdkProbe()"
      : "client.automations.list({ limit: 2 })";
  await writeFile(
    resolve(consumer, "check-types.ts"),
    `${moduleImport}
declare const token: string;
const client = new TremiApiClient({ token });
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

  if (eventsSchema) {
    await cp(
      resolve(root, "scripts/watch-runs.ts"),
      resolve(consumer, "watch-runs.ts"),
    );
    await cp(
      resolve(root, "scripts/check-events.mjs"),
      resolve(consumer, "check-events.mjs"),
    );
    await cp(
      resolve(root, "scripts/events-fixtures.json"),
      resolve(consumer, "events-fixtures.json"),
    );
    execFileSync(
      process.execPath,
      [
        resolve(root, "node_modules/typescript/bin/tsc"),
        "--strict",
        "--target",
        "ES2022",
        "--module",
        "NodeNext",
        "--outDir",
        "events-examples",
        "watch-runs.ts",
      ],
      { cwd: consumer, stdio: "inherit" },
    );
    execFileSync(process.execPath, [resolve(consumer, "check-events.mjs")], {
      cwd: consumer,
      stdio: "inherit",
    });
  }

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
