# Putting the website online

The site needs one Linux server with Node.js 22.9 or newer and permanent storage. Hosting that discards local files between runs (most "serverless" hosting) will lose applications and resumes.

These steps have not been run on a real server yet. Test everything with sample data before announcing the site.

## 1. Settings

Copy `.env.example` to `.env.local` on the server and set:

| Setting | Value |
|---|---|
| `SITE_URL` | The public address, starting with `https://`. Set it before building. |
| `DATA_DIR` | A permanent folder outside the code, such as `/var/lib/company-site` |
| `TRUST_PROXY` | `1`, when using the proxy below |
| `SMTP_URL`, `NOTIFY_FROM`, `NOTIFY_TO` | Optional. Email notices for new messages and applications |

Only the account that runs the site should be able to read `.env.local` and `DATA_DIR`.

## 2. Create the account and folders

The site runs as its own account, which must own both the code and the data. Put the code in `/srv/company-site` first, then:

```
sudo useradd --system --create-home --shell /usr/sbin/nologin company-site
sudo mkdir -p /var/lib/company-site /var/backups/company-site
sudo chown -R company-site: /srv/company-site /var/lib/company-site /var/backups/company-site
sudo chmod 700 /var/lib/company-site /var/backups/company-site
sudo chmod 600 /srv/company-site/.env.local
```

## 3. Build

Run every command as that account. If `create-admin` runs as root, the site cannot write to its own database.

```
cd /srv/company-site
sudo -u company-site npm ci
sudo -u company-site npm run build
sudo -u company-site npm run create-admin -- you@example.com
```

## 4. Keep it running

Example `/etc/systemd/system/company-site.service`. Adjust the user and paths:

```ini
[Unit]
Description=Company website
After=network.target

[Service]
User=company-site
WorkingDirectory=/srv/company-site
ExecStart=/usr/bin/npx next start -H 127.0.0.1 -p 3000
Restart=always
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target
```

Start it now and at every boot:

```
sudo systemctl daemon-reload
sudo systemctl enable --now company-site
```

`-H 127.0.0.1` matters: visitors must only be able to reach the site through the proxy.

## 5. HTTPS

Example `Caddyfile`. Caddy gets the certificate and sets `X-Forwarded-For` itself:

```
www.example.com {
	request_body {
		max_size 6MB
	}
	reverse_proxy 127.0.0.1:3000
}
```

With another proxy, make sure it overwrites or appends `X-Forwarded-For`, passes on the `Host` header and limits requests to 6 MB. Without that limit, very large uploads can use up the server's memory.

## 6. Backups

Run this every day, for example with cron, and copy the result to another machine:

```
cd /srv/company-site && sudo -u company-site npm run backup -- /var/backups/company-site
```

Backups contain personal information. Protect them like the originals, and delete old ones on the same schedule.

**To restore:** stop the site, move the current `DATA_DIR` aside, copy the chosen backup folder to `DATA_DIR`, check that the site's account can read and write it, and start the site.

## 7. Updating

Make a backup, get the new code, then run `npm ci` and `npm run build` as the `company-site` account and restart the service. The database upgrades itself.
