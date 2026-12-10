#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

case "${1:-}" in
  package) shift; node scripts/package.mjs "$@" ;;
  check) node scripts/package.mjs ;;
  *) echo "Usage: $0 {package [version]|check}" >&2; exit 2 ;;
esac
