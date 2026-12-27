#!/usr/bin/env bash
set -Eeuo pipefail

# Upload the provenance-complete LOSTPROJECT tire-library v2 metadata to Cloudflare R2.
# Never place R2 credentials in this repository.
ACCOUNT_ID="51148429552a3823de0957a9d657ba0b"
BUCKET="lostproject-assets"
REMOTE="lostproject-r2"
OBJECT_KEY="assets/data/lostproject-tire-library-v2.json.gz"
REMOTE_OBJECT="$REMOTE:$BUCKET/$OBJECT_KEY"
SOURCE_FILE="${1:-$HOME/Downloads/lostproject-tire-library-v2.json.gz}"

fail() { printf '\nERROR: %s\n' "$*" >&2; exit 1; }

[[ -f "$SOURCE_FILE" ]] || fail "File not found: $SOURCE_FILE. Download the v2 gzip file first."
command -v rclone >/dev/null 2>&1 || fail "rclone is not installed. Install it with: brew install rclone"
command -v gzip >/dev/null 2>&1 || fail "gzip is required."
command -v python3 >/dev/null 2>&1 || fail "python3 is required for remote-size verification."

LOCAL_BYTES="$(wc -c < "$SOURCE_FILE" | tr -d ' ')"
[[ "$LOCAL_BYTES" -gt 1000 ]] || fail "Compressed catalog looks unexpectedly small ($LOCAL_BYTES bytes)."
gzip -t "$SOURCE_FILE" || fail "The local gzip file is invalid."

# rclone remote uses env_auth=true; environment variables do not persist between sessions.
if [[ -z "${AWS_ACCESS_KEY_ID:-}" || -z "${AWS_SECRET_ACCESS_KEY:-}" ]]; then
  printf 'Use an R2 API token with Object Read & Write scoped to %s.\n' "$BUCKET"
  read -r -p 'R2 Access Key ID: ' AWS_ACCESS_KEY_ID
  read -r -s -p 'R2 Secret Access Key: ' AWS_SECRET_ACCESS_KEY
  printf '\n'
fi
[[ -n "${AWS_ACCESS_KEY_ID:-}" && -n "${AWS_SECRET_ACCESS_KEY:-}" ]] || fail 'Credentials cannot be empty.'
export AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY AWS_REGION=auto

if ! rclone listremotes | grep -Fxq "$REMOTE:"; then
  rclone config create "$REMOTE" s3 \
    provider Cloudflare \
    env_auth true \
    endpoint "https://${ACCOUNT_ID}.r2.cloudflarestorage.com" \
    region auto \
    no_check_bucket true \
    --non-interactive >/dev/null
fi

printf 'Source: %s (%s bytes)\n' "$SOURCE_FILE" "$LOCAL_BYTES"
printf 'Destination: %s\n' "$REMOTE_OBJECT"
printf 'Uploading provenance-complete v2 metadata only. The 6,235 WebP image objects are not re-uploaded.\n'

rclone mkdir "$REMOTE:$BUCKET/assets/data"
rclone copyto "$SOURCE_FILE" "$REMOTE_OBJECT" \
  --s3-no-check-bucket \
  --retries 5 \
  --low-level-retries 10 \
  --progress

printf '\nVerifying the remote object is readable and is a valid gzip stream...\n'
REMOTE_BYTES="$(rclone lsjson "$REMOTE_OBJECT" --stat | python3 -c 'import json,sys; d=json.load(sys.stdin); print(d.get("Size", -1))')"
[[ "$REMOTE_BYTES" = "$LOCAL_BYTES" ]] || fail "Size mismatch: local=${LOCAL_BYTES}, remote=${REMOTE_BYTES}."
rclone cat "$REMOTE_OBJECT" | gzip -t || fail 'The R2 object could not be read back as a valid gzip stream.'

printf '\nCATALOG DATA UPLOAD VERIFIED\n'
printf 'Object: %s/%s\n' "$BUCKET" "$OBJECT_KEY"
printf 'Bytes: %s\n' "$REMOTE_BYTES"
printf 'Public URL: https://pub-c6b367d25956410cb059bef089e610a5.r2.dev/%s\n' "$OBJECT_KEY"
