# Deploying to the Ubuntu server

Every push is built and checked on GitHub first. If that passes, it goes to the server:

| Branch | Version | Folder on the server | Port |
| --- | --- | --- | --- |
| `master` | live | `/home/twofloww-deploy/twofloww/live` | 3100 |
| `develop` | development | `/home/twofloww-deploy/twofloww/development` | 3101 |

The server builds the new version in its own folder and tries it on a spare port. Only then does it replace the running one, which takes about a second. If anything fails, the running version stays or comes back.

## Set up once

The site that runs now keeps running until step 4, whatever it was started with.

**1. Find the settings file of the site that runs now** (on the server):

```bash
sudo find /home /root /var/www /opt /srv -maxdepth 6 -name '.env*' -not -path '*/node_modules/*' 2>/dev/null
```

**2. Prepare the server.** Replace the path and the email with your own. The email is the one you sign in to the admin panel with.

```bash
curl -fsSLO https://raw.githubusercontent.com/Amankumar-007/company/master/scripts/setup-vps.sh
sudo bash setup-vps.sh /path/to/.env.local you@example.com
```

It creates the user `twofloww-deploy`, copies the settings, picks a private admin address for each version, and installs Node.js 22 and PM2 if they are missing. At the end it shows your admin addresses and four values for the next step.

**3. Add the four values on GitHub** as repository secrets (Settings → Secrets and variables → Actions): `VPS_HOST`, `VPS_USER`, `VPS_HOST_KEY`, `VPS_SSH_KEY`. If SSH doesn't use port 22, also add a repository *variable* `VPS_SSH_PORT`.

Then open Actions → Deploy → Run workflow and pick `master`. Do the same with `develop`.

**4. Point the web server at the new version.** With Nginx, find the site's file:

```bash
grep -rn proxy_pass /etc/nginx/sites-enabled /etc/nginx/conf.d
```

In the live site's `location /` block, use exactly this:

```nginx
client_max_body_size 12m;
proxy_pass http://localhost:3100;
proxy_set_header Host $host;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
```

Then check and reload:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

`Host` is needed to sign in on any domain other than twofloww.in, and `X-Forwarded-For` for the limits on sign-in attempts and forms. If something is wrong, put the old `proxy_pass` line back and reload.

**5. Stop the old version** once the new one has worked for a while.

For the development version, give a subdomain its own Nginx site with port 3101 and HTTPS. Signing in to its admin panel only works over HTTPS.

## Settings

They are in `shared/.env` in each version's folder, and deploys never change them. `.env.example` explains every name.

```bash
sudo -u twofloww-deploy nano /home/twofloww-deploy/twofloww/live/shared/.env
sudo -u twofloww-deploy -H pm2 restart twofloww-live
```

A restart is enough for everything, `ADMIN_PATH` and `ADMIN_EMAILS` included, except names that start with `NEXT_PUBLIC_`: those are built in, so run the Deploy workflow again.

The development version starts with a copy of the live settings, so it uses the same database, uploads and lead emails. Use a second Supabase project there if you want to experiment freely.

## Go back to the previous version

```bash
sudo -u twofloww-deploy -H bash /home/twofloww-deploy/twofloww/live/current/scripts/deploy-on-server.sh live rollback
```

The last three working versions are kept. The next push deploys the newest code again, so fix or revert the change on GitHub too.

## Look at the log

```bash
sudo -u twofloww-deploy -H pm2 logs twofloww-live --lines 50
```
