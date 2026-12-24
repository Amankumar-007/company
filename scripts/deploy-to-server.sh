#!/usr/bin/env bash
# Runs in GitHub Actions: sends the checked-out commit to the server and starts
# scripts/deploy-on-server.sh there. Reads TARGET and the VPS_* values from the
# environment; see .github/workflows/deploy.yml.
set -Eeuo pipefail

[[ $TARGET =~ ^(live|development)$ && $VPS_SSH_PORT =~ ^[0-9]+$ ]] || { echo "Bad TARGET or VPS_SSH_PORT"; exit 1; }

keys=$(mktemp -d)
trap 'rm -rf "$keys"' EXIT
(umask 077; printf '%s\n' "$VPS_SSH_KEY" | tr -d '\r' > "$keys/id")
# Only the server that owns this key is accepted, so nobody can pose as it.
host=$VPS_HOST; [ "$VPS_SSH_PORT" = 22 ] || host="[$VPS_HOST]:$VPS_SSH_PORT"
printf '%s %s\n' "$host" "$VPS_HOST_KEY" > "$keys/known_hosts"

server() {
  ssh -i "$keys/id" -p "$VPS_SSH_PORT" -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=20 -o ServerAliveInterval=30 \
    -o StrictHostKeyChecking=yes -o UserKnownHostsFile="$keys/known_hosts" "$VPS_USER@$VPS_HOST" "$@"
}

release="$(date -u +%Y%m%d%H%M%S)-$(git rev-parse --short=7 HEAD)"
folder="twofloww/$TARGET/releases/$release"
echo "Sending $release to the $TARGET version"
git archive --format=tar.gz HEAD | server "mkdir -p $folder && tar -xz -C $folder"
server "bash $folder/scripts/deploy-on-server.sh $TARGET $release" < /dev/null
