// The SDK packager calls this helper with the checked-in OpenAPI bytes,
// provenance.json, and whether a release is being built. It validates that
// the digest matches and that releases use a production WattsonHealth ref.
// It throws on invalid data and leaves the checkout unchanged.
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../", import.meta.url));

export function checkProvenance(schema, provenance, requireProduction = false) {
  const { source_commit, source_ref, schema_sha256 } = provenance;
  const bootstrap =
    source_commit === null && source_ref === "bootstrap" && !requireProduction;
  const branch =
    typeof source_ref === "string" && /^refs\/heads\/.+$/.test(source_ref);
  const commit =
    typeof source_commit === "string" && /^[0-9a-f]{40}$/.test(source_commit);

  if (
    !bootstrap &&
    (!branch ||
      !commit ||
      (requireProduction && source_ref !== "refs/heads/main"))
  ) {
    throw new Error(
      "SDK provenance must identify the WattsonHealth source branch and commit.",
    );
  }
  if (createHash("sha256").update(schema).digest("hex") !== schema_sha256) {
    throw new Error(
      "OpenAPI schema digest differs from the recorded SDK provenance.",
    );
  }
}
