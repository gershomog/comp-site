# Company website

Public website with a Careers page, a contact form and a private admin area.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.9 or newer. In a terminal, in this folder:

```
npm install
npm run create-admin -- you@example.com
npm run seed:samples
npm run dev
```

- `create-admin` asks you to choose a password of at least 12 characters. It is not shown while you type.
- `seed:samples` is optional. It adds three sample positions.

Then open:

- Website: http://localhost:3000
- Admin area: http://localhost:3000/admin

Press Ctrl+C in the terminal to stop.

## Use the admin area

- **Positions:** add, edit, open or close a position. Only open positions appear on the Careers page.
- **Applications:** read applications and download resumes. Deleting an application also deletes the resume.
- **Messages:** read contact messages, mark them as handled or delete them.

Forgot a password? Run `npm run create-admin -- you@example.com` again and choose a new one.

## Add your branding and content

Text files are in `src`. After changing one, the site updates by itself while `npm run dev` is running.

| What | Where |
|---|---|
| Company name, logo, color, contact details, social links | `src/config/site.ts` |
| Home page text | `src/content/home.ts` |
| Services | `src/content/services.ts` |
| About, Careers and Privacy text | `src/content/about.ts`, `careers.ts`, `privacy.ts` |
| Testimonials | `src/content/testimonials.ts` |
| Photos and video | Files in `public/images` and `public/video`, listed in `src/content/media.ts` |

For the logo, put the file in `public`, for example `public/logo.svg`, and set:

```ts
logo: { src: '/logo.svg', width: 160, height: 40 },
```

Each item has a `status`. Change it to `'confirmed'` once the content is real and approved. The website does not mark stock photos, the stock video or empty testimonials, so use `npm run check:launch` to see what is left.

## Before going live

Run `npm run check:launch` to list everything that is still a placeholder, then work through [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md). Hosting steps are in [docs/deployment.md](docs/deployment.md).

## For developers

| Command | What it does |
|---|---|
| `npm run check` | Types, lint and unit tests |
| `npm run build && npm run test:e2e` | Browser tests. The first time, run `npx playwright install chromium` |
| `npm run backup -- <folder>` | Saves the database and resumes to a dated folder |

Settings are described in [.env.example](.env.example). Data is stored in `data/`, which is never committed.
