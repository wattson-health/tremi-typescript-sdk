#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

case "${1:-}" in
  generate) shift; node scripts/generate.mjs "$@" ;;
  package) shift; node scripts/package.mjs "$@" ;;
  check)
    git ls-files --error-unmatch openapi.yml provenance.json src/schema.ts >/dev/null
    node scripts/generate.mjs openapi.yml
    if ! git diff --quiet -- src/schema.ts openapi.yml provenance.json ||
       [[ -n "$(git ls-files --others --exclude-standard -- src/schema.ts openapi.yml provenance.json)" ]]; then
      git status --short -- src/schema.ts openapi.yml provenance.json
      echo "Generated SDK is out of date. Run ./scripts/build.sh generate openapi.yml." >&2
      exit 1
    fi
    node scripts/package.mjs
    ;;
  *) echo "Usage: $0 {generate [schema [commit ref]]|package [version]|check}" >&2; exit 2 ;;
esac
