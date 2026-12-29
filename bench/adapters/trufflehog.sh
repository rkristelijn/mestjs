#!/usr/bin/env bash
# trufflehog adapter: secret scanner with detectors per provider, files only.
#
# Contract: see keur.sh.
# Tool: `trufflehog filesystem . --json --no-update`, unverified results included (the fixtures
# hold fake keys, which never verify). One JSON object per line; jq picks file, line, detector.
set -euo pipefail
dir=${1:?usage: trufflehog.sh DIR}
command -v trufflehog >/dev/null || exit 3

cd "$dir"
trufflehog filesystem . --json --no-update --results=verified,unknown,unverified 2>/dev/null \
  | jq -r 'select(.SourceMetadata.Data.Filesystem != null)
           | [(.SourceMetadata.Data.Filesystem.file | ltrimstr("./")), ((.SourceMetadata.Data.Filesystem.line // 1) | tostring), .DetectorName] | @tsv' || true
