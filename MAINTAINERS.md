# Maintainer build notes

Use Node.js 24 and Bash to build and test the checked-in client as SDK CI does.

```bash
npm ci --ignore-scripts
./scripts/build.sh check
```

The check builds and install-tests a tarball and writes it to `dist/` with its provenance. Run `./scripts/build.sh --help` for packaging modes and version rules.
