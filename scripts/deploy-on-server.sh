#!/usr/bin/env bash
# Runs on the server, as the deploy user:
#   deploy-on-server.sh <live|development> <release>   build and switch to a release
#   deploy-on-server.sh <live|development> rollback    go back to the previous one
#
# ~/twofloww/<target>/
#   releases/<time>-<commit>/   one folder per deploy; the last 3 working ones are kept
#   current -> releases/…       the running one
#   shared/.env                 the site's settings; deploys only ever read it
#
# The running version is only replaced after the new one has been built and has
# answered on a spare port. If it then fails on the real port, the old one returns.
set -Eeuo pipefail

target=${1:-} release=${2:-}
case $target in
  live) port=3100 ;;
  development) port=3101 ;;
  *) echo "Usage: $0 <live|development> <release|rollback>" >&2; exit 2 ;;
esac
name=twofloww-$target
root=$HOME/twofloww/$target
settings=$root/shared/.env
is_release='^[0-9]{14}-[0-9a-f]{7,}$'

fail() { echo "✗ $*" >&2; exit 1; }

if [ "$release" != rollback ]; then
  [[ $release =~ $is_release ]] || fail "Bad release name."
  folder=$root/releases/$release
  [ -d "$folder" ] || fail "$folder does not exist."
  trial=''
  cleanup() {
    [ -z "$trial" ] || kill "$trial" 2>/dev/null || true
    # A release that never became usable is removed.
    [ -f "$folder/.ready" ] || rm -rf "${folder:?}"
  }
  trap cleanup EXIT
fi

# Node and PM2 may come from nvm, which a non-interactive login doesn't load.
[ ! -s "$HOME/.nvm/nvm.sh" ] || . "$HOME/.nvm/nvm.sh"
command -v node >/dev/null && command -v pm2 >/dev/null || fail "Node.js or PM2 is missing on the server. Run scripts/setup-vps.sh."
node -e 'const [a, b] = process.versions.node.split(".").map(Number); process.exit(a > 20 || (a === 20 && b >= 9) ? 0 : 1)' \
  || fail "Node.js $(node -v) is too old; this site needs 20.9 or newer."

# PM2 keeps a background process; without 9>&- it would hold the lock forever.
pm() { pm2 "$@" 9>&-; }

exec 9> "$root/.lock"
flock -n 9 || fail "Another deploy of the $target version is running."

answers() { # <port>: does the home page load within 40 seconds?
  for _ in $(seq 40); do
    [ "$(curl -s -o /dev/null -m 10 -w '%{http_code}' "http://localhost:$1/")" = 200 ] && return 0
    sleep 1
  done
  return 1
}

run() { # <release>: make it the running version
  pm delete "$name" >/dev/null 2>&1 || true
  # -H localhost: only the web server on this machine can reach it. (127.0.0.1
  # doesn't work here: Next then treats the admin rewrite as another website.)
  (cd "$root/releases/$1" && NODE_ENV=production pm start node_modules/next/dist/bin/next --name "$name" --time -- start -H localhost -p "$port" >/dev/null)
  answers "$port" || return 1
  ln -sfn "releases/$1" "$root/current.new" && mv -T "$root/current.new" "$root/current"
  pm save >/dev/null
}

current=$(basename "$(readlink "$root/current" 2>/dev/null || true)")
[[ $current =~ $is_release ]] || current=''

switch_to() {
  if run "$1"; then return 0; fi
  echo "--- last log lines of $1"; pm logs "$name" --nostream --lines 20 || true
  if [ -z "$current" ]; then pm delete "$name" >/dev/null 2>&1 || true; fail "$1 did not start."; fi
  run "$current" || fail "$1 did not start, and $current did not come back either. The $target version is DOWN."
  fail "$1 did not start, so $current is running again."
}

if [ "$release" = rollback ]; then
  previous=$(cd "$root/releases" && find . -mindepth 2 -maxdepth 2 -name .ready -printf '%h\n' | sed 's|^\./||' | sort | awk -v c="$current" '$0 < c' | tail -1)
  [ -n "$previous" ] || fail "There is no earlier version to go back to."
  switch_to "$previous"
  echo "✓ The $target version is back on $previous"
  exit 0
fi

[ -s "$settings" ] || fail "The settings file $settings is missing or empty. See docs/vps-deploy.md."
grep -q '^NEXT_PUBLIC_SUPABASE_URL=.' "$settings" || fail "NEXT_PUBLIC_SUPABASE_URL is not set in $settings."
grep -q '^ADMIN_PATH=.' "$settings" && grep -Eq '^ADMIN_EMAILS?=.' "$settings" \
  || echo "! ADMIN_PATH or ADMIN_EMAILS is not set in $settings, so the admin panel will be off."
# Something else on the port means a different program would be answering for us.
if [ -z "$current" ] && ! pm describe "$name" >/dev/null 2>&1 && curl -s -o /dev/null -m 3 "http://localhost:$port/"; then
  fail "Port $port is already used by another program on this server."
fi

ln -s "$settings" "$folder/.env.local"
cd "$folder"
echo "Installing and building $release"
npm ci --include=dev --no-audit --no-fund --loglevel=error
npm run build

echo "Trying it on a spare port"
NODE_ENV=production node node_modules/next/dist/bin/next start -H localhost -p "$((port + 100))" > trial.log 2>&1 9>&- &
trial=$!
answers "$((port + 100))" && kill -0 "$trial" 2>/dev/null || { cat trial.log; fail "The new version did not start. ${current:+$current is still running.}"; }
kill "$trial"; wait "$trial" 2>/dev/null || true; trial=''

switch_to "$release"
touch .ready
echo "✓ The $target version is now $release (port $port)"

# Keep the running release and the two working ones before it.
find "$root/releases" -mindepth 1 -maxdepth 1 -type d -printf '%f\n' | grep -E "$is_release" | sort -r | tail -n +4 | while read -r old; do
  [ "$old" = "$release" ] || rm -rf "${root:?}/releases/${old:?}"
done
