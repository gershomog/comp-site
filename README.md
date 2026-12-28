# Company website

Public website with a Careers page and a contact form. It has no database: all content is in the files listed below, and submitted forms are sent by email.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.9 or newer. In a terminal, in this folder:

```
npm install
npm run dev
```

Then open http://localhost:3000.

Press Ctrl+C in the terminal to stop.

## Add your branding and content

Text files are in `src`. After changing one, the site updates by itself while `npm run dev` is running.

| What | Where |
|---|---|
| Company name, logo, color, contact details, social links | `src/config/site.ts` |
| Menus at the top of the page | `src/content/menu.ts` |
| Home page text | `src/content/home.ts` |
| Services | `src/content/services.ts` |
| About, Careers and Privacy text | `src/content/about.ts`, `careers.ts`, `privacy.ts` |
| Job positions | `src/content/positions.ts` |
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

Settings are described in [.env.example](.env.example). The forms only work once the email settings are filled in.
