# Putting the website online

The site keeps no data of its own, so it runs on Vercel or any other host that supports Next.js.

## Settings

On Vercel, add these under **Settings > Environment Variables**, then redeploy. Changes only apply to new deployments.

| Setting | Value |
|---|---|
| `SITE_URL` | The public address, starting with `https://` |
| `TRUST_PROXY` | `1` on Vercel, so the limit on form submissions counts each visitor separately |
| `SMTP_URL` | Your mail server, such as `smtps://user:password@smtp.example.com:465`. Special characters in the password must be URL-encoded |
| `NOTIFY_FROM` | The sender address. Your mail provider must allow it |
| `NOTIFY_TO` | Where messages and applications should arrive |

## Forms

Contact messages and job applications are emailed to `NOTIFY_TO`, with resumes attached. **The email is the only copy.** Until the three email settings are filled in, both forms show an error that asks visitors to write to the address in `src/config/site.ts`.

Resumes can be up to 4 MB, because Vercel refuses requests above 4.5 MB.

After each change to the email settings, send one test message and one test application on the live site.
