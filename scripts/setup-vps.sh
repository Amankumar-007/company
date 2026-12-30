#!/usr/bin/env bash
# Prepares an Ubuntu server for the automatic deploys. Run it once, as root:
#   sudo bash setup-vps.sh <current .env file of the site> <admin email>
# It doesn't touch the site that is running now, nor the web server. Running it
# again is safe: it keeps the settings files and makes a new deploy key.
set -Eeuo pipefail

# The same places a deploy login looks for programs, so the checks below match it.
export PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin

env_file=${1:-} admin_email=${2:-}
user=twofloww-deploy

fail() { echo "✗ $*" >&2; exit 1; }
[ "$(id -u)" = 0 ] || fail "Run this with sudo."
[ -s "$env_file" ] || fail "Usage: sudo bash $0 /path/to/the/site/.env.local you@example.com"
[[ $admin_email =~ ^[^@[:space:],]+@[^@[:space:],]+\.[^@[:space:],]+$ ]] || fail "Add the email you sign in to the admin panel with."
grep -q '^NEXT_PUBLIC_SUPABASE_URL=.' "$env_file" || fail "$env_file doesn't look like this site's settings: NEXT_PUBLIC_SUPABASE_URL is not in it."

id "$user" >/dev/null 2>&1 || adduser --quiet --disabled-password --gecos '' "$user"
usermod -p '*' "$user" # no password at all: only the deploy key can sign in
home=$(getent passwd "$user" | cut -d: -f6)
as_user() { sudo -u "$user" -H env PATH="$PATH" bash -c "cd ~ && $1"; }

if ! as_user 'node -e "const [a, b] = process.versions.node.split(\".\").map(Number); process.exit(a > 20 || (a === 20 && b >= 9) ? 0 : 1)"' 2>/dev/null; then
  if as_user 'command -v node' >/dev/null; then
    fail "Node.js $(as_user 'node -v') is too old. Update it to 22 first; the site running now may need a restart after that."
  fi
  echo "Installing Node.js 22"
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash - >/dev/null
  apt-get install -y -qq nodejs >/dev/null
fi
as_user 'command -v pm2' >/dev/null || { echo "Installing PM2"; npm install -g --silent pm2; }
as_user 'node -v && pm2 -v' >/dev/null 2>&1 || fail "Node.js or PM2 was installed, but $user can't find it. Check 'npm prefix -g'."

echo "Preparing folders and settings"
for target in live development; do
  as_user "mkdir -p twofloww/$target/releases twofloww/$target/shared"
  settings=$home/twofloww/$target/shared/.env
  if [ ! -s "$settings" ]; then
    install -m 600 -o "$user" -g "$user" "$env_file" "$settings"
    # A private admin address of its own for each version, and who may enter.
    sed -i -E '/^(ADMIN_PATH|ADMIN_EMAILS)=/d' "$settings"
    printf '\nADMIN_PATH=panel-%s-1\nADMIN_EMAILS=%s\n' "$(openssl rand -hex 10)" "$admin_email" >> "$settings"
  fi
done

# A key that is only used for deploys; "restrict" turns off terminals and tunnels.
as_user 'mkdir -p -m 700 .ssh && rm -f .ssh/deploy_key .ssh/deploy_key.pub && ssh-keygen -q -t ed25519 -N "" -C github-deploy -f .ssh/deploy_key
  touch .ssh/authorized_keys && chmod 600 .ssh/authorized_keys && sed -i "/ github-deploy$/d" .ssh/authorized_keys
  echo "restrict $(cat .ssh/deploy_key.pub)" >> .ssh/authorized_keys'

# Bring the site back after a server restart.
if command -v systemctl >/dev/null && [ -d /run/systemd/system ]; then
  env PATH="$PATH" pm2 startup systemd -u "$user" --hp "$home" >/dev/null
fi

cat <<TEXT

✓ The server is ready. The site running now was not changed.

Add these in GitHub: the repo's Settings → Secrets and variables → Actions → New repository secret.

VPS_HOST        this server's IP address
VPS_USER        $user
VPS_HOST_KEY    $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)
VPS_SSH_KEY     everything from BEGIN to END, both lines included:

$(cat "$home/.ssh/deploy_key")

The key above is not kept on this server. Don't send it to anyone.

Your private admin addresses (keep them to yourself):
  live         /$(sed -n 's/^ADMIN_PATH=//p' "$home/twofloww/live/shared/.env")
  development  /$(sed -n 's/^ADMIN_PATH=//p' "$home/twofloww/development/shared/.env")
TEXT
rm -f "$home/.ssh/deploy_key"
