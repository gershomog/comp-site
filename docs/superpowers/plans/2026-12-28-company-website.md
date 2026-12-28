# Company Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a professional company website for an AI solutions provider serving finance and insurance tech partners, with one Careers page and a small private admin.

**Architecture:** One Next.js App Router project. Marketing pages are static and read typed content files; Careers and admin read SQLite on every request. The two public forms post to route handlers (no Server Action body limit to work around); admin forms use Server Actions, each checking the session itself.

**Tech Stack:** Next.js 16.5, React 19, TypeScript 5.9, Tailwind CSS 4, better-sqlite3 13, zod 4, nodemailer 11, file-type 22, tsx, Vitest 5, Playwright 1.66 with axe

**Spec:** `docs/superpowers/specs/2026-12-28-company-website-design.md`

## Global Constraints

- Node `>=22`. Pin `typescript@~5.9` and `eslint@^9`: `eslint-config-next` 16.5 requires TypeScript below 6.1. `next lint` no longer exists; run ESLint directly.
- `cookies()`, `headers()`, `params` and `searchParams` are async. Database-backed pages call `await connection()` from `next/server`.
- No text, images or branding from aitalenthunt.com. It must not look like a recruitment agency or a job board.
- No invented testimonials, client names, certifications, statistics or offices presented as real. Placeholders are visibly labelled.
- No job search, filters, homepage job list or per-job pages.
- Light background, dark neutral text, one accent (default `#1e3a8a`), one self-hosted sans-serif (Inter). Borders over heavy shadows. Motion limited to hover and focus feedback.
- Works from 360 px. WCAG 2.2 AA.
- Resumes: PDF or DOCX, up to 5 MB (5 * 1024 * 1024 bytes), never under `public/`, never served without a valid session.
- Runtime data lives in `DATA_DIR` (default `./data`, git-ignored). Tests always set their own temporary `DATA_DIR` and never touch `./data`.
- Secrets only in environment variables, documented in `.env.example`: `DATA_DIR`, `SITE_URL`, `TRUST_PROXY`, `SMTP_URL`, `NOTIFY_FROM`, `NOTIFY_TO`.
- Fast checks run concurrently: `npm run check` runs typecheck, lint and unit tests in parallel. Browser tests run with 3 workers against one production build.
- Commit messages end with `Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>`.

## Review Focus

1. A position closes while someone is filling in the form: they see "This position has closed" beside the position field and keep what they typed. (Task 6)
2. The form is submitted before the page's JavaScript has loaded: it still works, and personal data never appears in the page address. (Tasks 5, 6)
3. The submit button is double-clicked on a slow connection: exactly one application is stored. (Task 6)
4. An applicant's name or resume filename has accents or non-Latin characters: it is stored, shown and downloaded correctly. (Tasks 6, 8)
5. An admin's session expires while editing a position: saving leads to the login page, not an error, and nothing is changed. (Task 8)

## File Structure

| Path | Responsibility |
|---|---|
| `src/config/site.ts` | Name, logo, accent, contact details, social links |
| `src/content/*.ts` | Page text, testimonials, media references, each with a review status |
| `src/lib/db.ts` | Opens SQLite, runs migrations |
| `src/lib/{positions,messages,applications,auth}.ts` | One data area each |
| `src/lib/{validation,rate-limit,notify,resume-files,form-response}.ts` | Shared form concerns |
| `src/components/` | Header, footer, sections, form fields |
| `src/app/(site)/` | Public pages |
| `src/app/api/{contact,applications}/route.ts` | Public form handlers |
| `src/app/admin/login/`, `src/app/admin/(protected)/` | Login; guarded admin pages |
| `scripts/` | create-admin, seed-samples, check-launch, backup |
| `tests/unit/`, `tests/e2e/` | Vitest; Playwright |

---

### Task 1: Project, theme and page shell

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `playwright.config.ts`, `.gitignore`, `.env.example`
- Create: `src/config/site.ts`, `src/lib/contrast.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/(site)/layout.tsx`, `src/app/(site)/page.tsx`, `src/components/{Logo,Header,MobileMenu,Footer,Container,Button}.tsx`
- Test: `tests/unit/site.test.ts`, `tests/e2e/shell.spec.ts`

**Interfaces:**
- Produces:
  - `site: SiteConfig` with `{ name: string; logo: { src: string; width: number; height: number } | null; accent: string; tagline: string; contact: { email: string; phone: string; address: string }; social: { label: string; url: string }[]; status: ReviewStatus }`
  - `type ReviewStatus = 'placeholder' | 'unconfirmed' | 'confirmed'` (exported from `src/config/site.ts`)
  - `contrastRatio(hexA: string, hexB: string): number`
  - `<Button href? variant="primary" | "secondary">`, `<Container>`
  - npm scripts: `dev`, `build`, `start`, `typecheck`, `lint`, `test`, `test:e2e`, `check`

- [ ] **Step 1: Set up the repository.** `git init -b main`, commit the existing `docs/`, then `git switch -c build-website`. `.gitignore` covers `node_modules`, `.next`, `data`, `.env*` except `.env.example`, `test-results`, `playwright-report`.
- [ ] **Step 2: Install dependencies and write config by hand** (the folder is not empty, so do not use create-next-app). `next.config.ts` sets `serverExternalPackages: ['better-sqlite3']`, `poweredByHeader: false`, and headers for all paths: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Content-Security-Policy: frame-ancestors 'none'`; for `/admin/:path*` also `X-Robots-Tag: noindex, nofollow`. Playwright starts `npm run start` on port 3100 with a temporary `DATA_DIR`, 3 workers, Chromium only.
- [ ] **Step 3: Look at the reference in a browser.** Load https://aitalenthunt.com/ once with Playwright, screenshot it at 1440 px and 390 px into the scratchpad (not the repo), and note spacing, type scale and section rhythm to guide our own design.
- [ ] **Step 4: Write the failing tests**

```ts
// tests/unit/site.test.ts
test('accent is readable behind white text', () => {
  expect(contrastRatio(site.accent, '#ffffff')).toBeGreaterThanOrEqual(4.5);
});
test('contrastRatio matches known values', () => {
  expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
});
```

```ts
// tests/e2e/shell.spec.ts
test('desktop navigation', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  for (const name of ['Services', 'Careers', 'About', 'Contact'])
    await expect(nav.getByRole('link', { name, exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Talk to us' }).first()).toHaveAttribute('href', '/contact');
});
test('phone menu opens, closes with Escape and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Menu' });
  await toggle.click();
  await expect(page.getByRole('link', { name: 'Careers', exact: true }).first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toBeFocused();
});
```

- [ ] **Step 5: Run `npm test` and `npm run build && npm run test:e2e`.** Expected: FAIL (modules and navigation missing).
- [ ] **Step 6: Implement the shell.** The root layout writes `site.accent` to the CSS variable `--accent`, which Tailwind's theme uses. `Logo` shows `site.name` as text when `site.logo` is null. Include a "Skip to main content" link and visible focus outlines. Name is `Company Name`; contact details are obvious placeholders (`hello@example.com`).
- [ ] **Step 7: Run `npm run check` and `npm run build && npm run test:e2e`.** Expected: PASS.
- [ ] **Step 8: Commit** `feat: add project setup and page shell`

---

### Task 2: Content, media and launch check

**Files:**
- Create: `src/content/{home,services,about,careers,testimonials,media,privacy}.ts`, `src/lib/launch-check.ts`, `scripts/check-launch.ts`, `LAUNCH-CHECKLIST.md`
- Create: `public/images/*`, `public/video/{company.mp4,company-poster.jpg,company.vtt}`, `docs/media-credits.md`
- Test: `tests/unit/content.test.ts`, `tests/unit/launch-check.test.ts`

**Interfaces:**
- Consumes: `site`, `ReviewStatus`
- Produces:
  - `services: ServicePage[]` with `{ slug: 'financial-services' | 'insurance'; title; summary; problems: string[]; solutions: { title: string; text: string }[]; steps: { title: string; text: string }[]; security: string[]; image: ImageKey; status: ReviewStatus }`
  - `testimonials: { quote: string; attribution: string; audience: 'partner' | 'team'; status: ReviewStatus }[]`
  - `images: Record<ImageKey, { src: string; alt: string; width: number; height: number; status: ReviewStatus }>`
  - `companyVideo: { src: string; poster: string; captions: string; title: string; status: ReviewStatus }`
  - `home`, `about`, `careers`, `privacy`: page text objects, each with `status`
  - `findLaunchIssues(items: { name: string; status: ReviewStatus }[]): string[]`

- [ ] **Step 1: Write the failing tests**

```ts
// content.test.ts
test('solutions match the approved draft list', () => {
  const titles = (slug: string) => services.find(s => s.slug === slug)!.solutions.map(s => s.title);
  expect(titles('financial-services')).toEqual(['Document processing', 'Fraud and anomaly detection support', 'Customer service assistants', 'Compliance review support']);
  expect(titles('insurance')).toEqual(['Claims intake and triage', 'Underwriting support', 'Policy document search', 'Customer service assistants']);
});
test('every media file exists and is credited', () => {
  const credits = readFileSync('docs/media-credits.md', 'utf8');
  for (const src of [...Object.values(images).map(i => i.src), companyVideo.src]) {
    expect(existsSync(`public${src}`)).toBe(true);
    expect(credits).toContain(src);
  }
});
test('unconfirmed testimonials do not name anyone', () => {
  for (const t of testimonials.filter(t => t.status !== 'confirmed'))
    expect(['Partner name, company', 'Team member name, role']).toContain(t.attribution);
});
// launch-check.test.ts
test('reports everything not confirmed', () => {
  expect(findLaunchIssues([{ name: 'Logo', status: 'placeholder' }, { name: 'Story', status: 'unconfirmed' }, { name: 'Email', status: 'confirmed' }]))
    .toEqual(['Logo: placeholder', 'Story: unconfirmed']);
});
```

- [ ] **Step 2: Run `npm test`.** Expected: FAIL.
- [ ] **Step 3: Collect media.** 8 to 10 photos of realistic offices, teams and work from Unsplash or Pexels, plus one short clip, all free for commercial use. Resize to at most 2000 px wide; compress video under 8 MB with the installed ffmpeg. If no clip can be downloaded, make a 15-second slideshow from the photos. Record path, source page, author and license for each file. Look at every image before using it.
- [ ] **Step 4: Write the content.** Plain, specific business English with no hype, numbers or named clients. Hero H1: `AI solutions for finance and insurance technology partners`. Security text describes general practices and claims no certification. Testimonial quotes read `Sample testimonial. Replace with a real quote from a partner.` (or `from a team member.`).
- [ ] **Step 5: Implement `findLaunchIssues` and `npm run check:launch`,** which gathers all content, prints the issues and exits 1 if there are any. `LAUNCH-CHECKLIST.md` lists them in plain language along with legal review of the privacy page, confirmation of services, hosting, domain and a tested backup.
- [ ] **Step 6: Run `npm run check`, then `npm run check:launch`.** Expected: checks PASS; launch check exits 1 and lists the placeholders.
- [ ] **Step 7: Commit** `feat: add content, media and launch check`

---

### Task 3: Home, Services, About, Privacy and error pages

**Files:**
- Create: `src/app/(site)/{services,services/[slug],about,privacy}/page.tsx`, `src/app/{not-found,error}.tsx`, `src/app/sitemap.ts`
- Create: `src/components/{Hero,Section,ServiceCard,Steps,CompanyVideo,PhotoGrid,Testimonials,ContactBand,SampleLabel}.tsx`
- Modify: `src/app/(site)/page.tsx`
- Test: `tests/e2e/pages.spec.ts`

**Interfaces:**
- Consumes: all content objects from Task 2; `Button`, `Container` from Task 1
- Produces: `<Section heading>`, `<PhotoGrid images>`, `<Testimonials audience?>`, `<SampleLabel text>` for reuse on Careers

- [ ] **Step 1: Write the failing tests**

```ts
test('home sections appear in the approved order', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI solutions for finance and insurance technology partners');
  await expect(page.locator('main h2')).toHaveText(['Who we help', 'Our AI services', 'How we work', 'Security and responsible AI', 'Inside our company', 'What people say', 'Careers', 'Talk to us']);
});
test('sample testimonials are labelled', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Sample testimonial', { exact: true }).first()).toBeVisible();
});
test('video downloads only when played', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', r => { if (r.url().endsWith('.mp4')) requests.push(r.url()); });
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(requests).toHaveLength(0);
  await page.getByRole('button', { name: /play video/i }).click();
  await expect.poll(() => requests.length).toBeGreaterThan(0);
});
for (const [path, h1] of [['/services', 'Our AI services'], ['/services/financial-services', 'AI for financial services'], ['/services/insurance', 'AI for insurance'], ['/about', 'About us'], ['/privacy', 'Privacy policy']])
  test(`${path} loads`, async ({ page }) => {
    expect((await page.goto(path))!.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
  });
test('unknown addresses show a helpful 404', async ({ page }) => {
  expect((await page.goto('/services/nope'))!.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Go to homepage' })).toBeVisible();
});
```

- [ ] **Step 2: Run `npm run build && npm run test:e2e -- pages`.** Expected: FAIL.
- [ ] **Step 3: Implement the pages.** Home follows the order above, with the hero as section 1; hero buttons are "Our services" (primary) and "Careers" (secondary). Service pages use `generateStaticParams` with `dynamicParams = false`. `CompanyVideo` renders the poster and a play button, then mounts `<video controls autoPlay>` with the captions track. Privacy covers what is collected, why, how long it is kept and how to request deletion, under a visible "Draft: needs legal review" note while unconfirmed. Every page sets its title and description.
- [ ] **Step 4: Run the same command plus `npm run check`.** Expected: PASS.
- [ ] **Step 5: Review screenshots** of each page at 390, 820 and 1440 px and fix alignment, cropping and spacing problems.
- [ ] **Step 6: Commit** `feat: add public pages`

---

### Task 4: Positions and Careers page

**Files:**
- Create: `src/lib/{db,positions}.ts`, `src/components/{PositionList,FormattedText}.tsx`, `src/app/(site)/careers/page.tsx`, `scripts/seed-samples.ts`
- Modify: `scripts/check-launch.ts`
- Test: `tests/unit/helpers.ts`, `tests/unit/positions.test.ts`, `tests/unit/formatted-text.test.tsx`, `tests/e2e/careers.spec.ts`, `tests/e2e/global-setup.ts`

**Interfaces:**
- Produces:
  - `getDb(): Database` (opens on first call, never at import, so builds create no database), `closeDb(): void`, `dataDir(): string`
  - `type PositionInput = { title: string; department: string; location: string; jobType: JobType; description: string; requirements: string; isOpen: boolean }`
  - `type Position = PositionInput & { id: number; slug: string; isSample: boolean; createdAt: string }`
  - `JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship'] as const`
  - `listOpenPositions()`, `listPositions(): Position[]` (newest first), `getPosition(id: number): Position | null`, `createPosition(input: PositionInput, isSample = false): Position`, `updatePosition(id: number, input: PositionInput): void`, `deletePosition(id: number): void`
  - Test helper `useTempDataDir(): void` (fresh `DATA_DIR` before each test, closed and removed afterwards)

Schema, versioned with `PRAGMA user_version`, with WAL and `foreign_keys = ON`:

```sql
CREATE TABLE positions (id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, department TEXT NOT NULL,
  location TEXT NOT NULL, job_type TEXT NOT NULL, description TEXT NOT NULL, requirements TEXT NOT NULL,
  is_open INTEGER NOT NULL, is_sample INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
CREATE TABLE applications (id INTEGER PRIMARY KEY, position_id INTEGER REFERENCES positions(id) ON DELETE SET NULL,
  position_title TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, link TEXT, message TEXT,
  resume_file TEXT NOT NULL UNIQUE, resume_name TEXT NOT NULL, consent_at TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE messages (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, company TEXT, subject TEXT NOT NULL,
  body TEXT NOT NULL, handled INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
CREATE TABLE admins (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE COLLATE NOCASE, password_hash TEXT NOT NULL);
CREATE TABLE sessions (token_hash TEXT PRIMARY KEY, admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL);
```

- [ ] **Step 1: Write the failing tests**

```ts
// positions.test.ts
test('only open positions are public', () => {
  createPosition({ ...input, title: 'Open one', isOpen: true });
  createPosition({ ...input, title: 'Closed one', isOpen: false });
  expect(listOpenPositions().map(p => p.title)).toEqual(['Open one']);
  expect(listPositions()).toHaveLength(2);
});
test('same title gets a different link, and editing keeps the link', () => {
  const a = createPosition({ ...input, title: 'AI Engineer' });
  const b = createPosition({ ...input, title: 'AI Engineer' });
  expect(a.slug).toBe('ai-engineer');
  expect(b.slug).toBe('ai-engineer-2');
  updatePosition(a.id, { ...input, title: 'Senior AI Engineer' });
  expect(getPosition(a.id)!.slug).toBe('ai-engineer');
});
test('a title with no Latin letters still gets a link', () => {
  expect(createPosition({ ...input, title: 'エンジニア' }).slug).toBe('position');
});
// formatted-text.test.tsx
test('formats paragraphs and lists and never injects markup', () => {
  const html = renderToStaticMarkup(<FormattedText text={'Intro\n\n- One\n- Two\n\n<script>x</script>'} />);
  expect(html).toContain('<p>Intro</p>');
  expect(html).toContain('<li>One</li><li>Two</li>');
  expect(html).not.toContain('<script>');
});
```

```ts
// careers.spec.ts (global-setup runs the sample seed in the test DATA_DIR)
test('a shared link opens its position', async ({ page }) => {
  await page.goto('/careers#ai-engineer');
  await expect(page.locator('#ai-engineer')).toHaveAttribute('open', '');
  await expect(page.locator('#data-engineer')).not.toHaveAttribute('open', '');
});
test('sample positions are labelled', async ({ page }) => {
  await page.goto('/careers');
  await expect(page.getByText('Sample position').first()).toBeVisible();
});
```

- [ ] **Step 2: Run `npm test` and the careers browser test.** Expected: FAIL.
- [ ] **Step 3: Implement the data layer, page and seed.** Each position is a `<details id={slug}>`; a small client component opens the one matching the address on load and on `hashchange`. The summary line shows title, department, location and job type; long unbroken text must wrap. The page order is: why work here, photos, team testimonials, open positions. With none open it says `We have no open positions right now, but we are always glad to hear from talented people.` `npm run seed:samples` adds "AI Engineer", "Data Engineer" and "Partner Success Manager" as samples and does nothing if samples exist. `check:launch` also reports sample positions.
- [ ] **Step 4: Add a unit test** rendering `<PositionList positions={[]} />` and expecting that sentence.
- [ ] **Step 5: Run `npm run check` and `npm run build && npm run test:e2e`.** Expected: PASS.
- [ ] **Step 6: Commit** `feat: add careers page and positions`

---

### Task 5: Contact form

**Files:**
- Create: `src/lib/{validation,rate-limit,notify,form-response,messages}.ts`, `src/app/api/contact/route.ts`, `src/app/(site)/contact/page.tsx`, `src/components/{ContactForm,FormField,useFormSubmit}.tsx`
- Test: `tests/unit/{contact-route,rate-limit,notify}.test.ts`, `tests/e2e/contact.spec.ts`

**Interfaces:**
- Consumes: `getDb`, `useTempDataDir`
- Produces:
  - `type FieldErrors = Record<string, string>`; `contactSchema` (zod); `fieldErrors(error: ZodError): FieldErrors`
  - `checkRateLimit(key: string, limit: number, windowMs: number, now?: number): boolean` (in memory; suits the single server)
  - `clientKey(headers: Headers): { key: string; shared: boolean }`: last `x-forwarded-for` entry when `TRUST_PROXY=1`, otherwise `{ key: 'shared', shared: true }`
  - `notifyAdmin(subject: string, adminPath: string): Promise<void>` (never throws; does nothing without SMTP settings; 5-second timeout)
  - `formResponse(request: Request, result: { ok: true } | { ok: false; status: 400 | 429 | 500; errors: FieldErrors }, page: string): Response`: JSON normally, or a 303 to `page?sent=1` / `page?error=1` when `Accept` includes `text/html`
  - `createMessage(input): number`, `listMessages(): Message[]`, `getMessage(id)`, `setMessageHandled(id: number, handled: boolean): void`, `deleteMessage(id: number): void`
  - `useFormSubmit(url: string)` returning `{ onSubmit, errors, pending, sent }`; ignores submits while pending, keeps typed values and focuses the first invalid field

Limits: name 100, email 254, company 120 (optional), message 4000; subject is `Partnership`, `Careers` or `Other`. All values are trimmed. Submissions: 10 per 10 minutes per visitor, 100 when the key is shared. Hidden trap field: `website`.

- [ ] **Step 1: Write the failing tests**

```ts
// contact-route.test.ts: post(fields, headers?) builds a FormData Request and calls POST
test('stores a valid message', async () => {
  expect((await post(valid)).status).toBe(200);
  expect(listMessages()[0]).toMatchObject({ name: 'Zoë 山田', subject: 'Partnership', handled: false });
});
test('returns an error per field and stores nothing', async () => {
  const res = await post({ ...valid, name: '   ', email: 'nope' });
  expect(res.status).toBe(400);
  expect(Object.keys((await res.json()).errors).sort()).toEqual(['email', 'name']);
  expect(listMessages()).toHaveLength(0);
});
test('trap field looks successful but stores nothing', async () => {
  expect((await post({ ...valid, website: 'x' })).status).toBe(200);
  expect(listMessages()).toHaveLength(0);
});
test('works without JavaScript and keeps data out of the address', async () => {
  const res = await post(valid, { accept: 'text/html' });
  expect(res.status).toBe(303);
  expect(res.headers.get('location')).toBe('/contact?sent=1');
});
// rate-limit.test.ts
test('blocks after the limit and recovers', () => {
  expect([1, 2, 3].map(() => checkRateLimit('a', 2, 1000, 0))).toEqual([true, true, false]);
  expect(checkRateLimit('a', 2, 1000, 1001)).toBe(true);
});
test('forwarded addresses are ignored unless the proxy is trusted', () => {
  expect(clientKey(new Headers({ 'x-forwarded-for': '1.2.3.4' })).shared).toBe(true);
});
// notify.test.ts
test('an unreachable mail server never fails a submission', async () => {
  process.env.SMTP_URL = 'smtp://127.0.0.1:1';
  await expect(notifyAdmin('New message', '/admin/messages/1')).resolves.toBeUndefined();
});
```

```ts
// contact.spec.ts
test('errors keep typed text, then sending succeeds', async ({ page }) => {
  await page.goto('/contact');
  await page.getByLabel('Name').fill('Sam Lee');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByLabel('Work email')).toBeFocused();
  await expect(page.getByLabel('Name')).toHaveValue('Sam Lee');
  await page.getByLabel('Work email').fill('sam@example.com');
  await page.getByLabel('Message').fill('Hello');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByRole('status')).toContainText('Thank you');
});
```

- [ ] **Step 2: Run `npm test` and the contact browser test.** Expected: FAIL.
- [ ] **Step 3: Implement.** The form uses `noValidate`, `method="post"` and `action="/api/contact"`. Errors link to fields with `aria-describedby`. Notification emails contain only the subject line and an admin link, no personal details. The page also shows contact details from `site`. `?sent=1` shows the same thank-you message and `?error=1` shows `We could not send this. Check the form and try again.`; Careers reuses both in Task 6.
- [ ] **Step 4: Run `npm run check` and `npm run build && npm run test:e2e`.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: add contact form`

---

### Task 6: Applications with resume upload

**Files:**
- Create: `src/lib/{resume-files,applications}.ts`, `src/app/api/applications/route.ts`, `src/components/ApplicationForm.tsx`
- Modify: `src/lib/validation.ts` (`applicationSchema`), `src/app/(site)/careers/page.tsx`
- Test: `tests/fixtures/{resume.pdf,resume.docx}`, `tests/unit/{resume-files,applications-route}.test.ts`, `tests/e2e/apply.spec.ts`

**Interfaces:**
- Consumes: Task 4 positions; Task 5 `formResponse`, `checkRateLimit`, `clientKey`, `notifyAdmin`, `useFormSubmit`, `FormField`
- Produces:
  - `MAX_RESUME_BYTES = 5 * 1024 * 1024`
  - `checkResume(file: File | null): Promise<{ ok: true; ext: 'pdf' | 'docx'; bytes: Buffer } | { ok: false; error: string }>` (type from content with `file-type`, not from the name)
  - `saveResume(bytes: Buffer, ext: string): string` (random UUID name in `DATA_DIR/uploads`), `resumePath(file: string): string`, `deleteResume(file: string): void` (a missing file is fine; other failures throw)
  - `type Application = { id: number; positionId: number | null; positionTitle: string; name: string; email: string; phone: string | null; link: string | null; message: string | null; resumeFile: string; resumeName: string; createdAt: string }`
  - `createApplication(input, bytes: Buffer, ext: string): number`, `listApplications(): Application[]`, `getApplication(id: number): Application | null`, `deleteApplication(id: number): void`

Fields: `position` (id or `general`), `name` 100, `email` 254, `phone` 40 (optional), `link` 300 (optional, `http` or `https` only), `message` 4000 (optional), `resume`, `consent`. General applications store the title `General application`.

- [ ] **Step 1: Write the failing tests**

```ts
// resume-files.test.ts
test('accepts real PDF and DOCX files', async () => {
  expect(await checkResume(fixture('resume.pdf'))).toMatchObject({ ok: true, ext: 'pdf' });
  expect(await checkResume(fixture('resume.docx'))).toMatchObject({ ok: true, ext: 'docx' });
});
test.each([
  ['nothing chosen', null, 'Choose your resume'],
  ['empty file', new File([], 'a.pdf'), 'This file is empty'],
  ['renamed program', new File(['MZ...'], 'a.pdf'), 'Use a PDF or DOCX file'],
  ['too large', new File([new Uint8Array(MAX_RESUME_BYTES + 1)], 'a.pdf'), 'Use a file up to 5 MB'],
])('rejects %s', async (_name, file, error) => {
  expect(await checkResume(file)).toEqual({ ok: false, error });
});
// applications-route.test.ts
test('stores the application and its file, keeping the original name', async () => {
  expect((await apply({ ...valid, name: 'José Ñúñez', resume: fixture('resume.pdf', '履歴書.pdf') })).status).toBe(200);
  const [a] = listApplications();
  expect(a).toMatchObject({ name: 'José Ñúñez', resumeName: '履歴書.pdf', positionTitle: 'AI Engineer' });
  expect(existsSync(resumePath(a.resumeFile))).toBe(true);
});
test('a position that closed meanwhile gives a clear error', async () => {
  updatePosition(position.id, { ...input, isOpen: false });
  const res = await apply(valid);
  expect(res.status).toBe(400);
  expect((await res.json()).errors.position).toBe('This position has closed. Choose another or send a general application.');
  expect(uploadedFiles()).toHaveLength(0);
});
test('a failed save leaves no file behind', async () => {
  getDb().exec('DROP TABLE applications');
  expect((await apply(valid)).status).toBe(500);
  expect(uploadedFiles()).toHaveLength(0);
});
test('consent is required and unsafe links are refused', async () => {
  const res = await apply({ ...valid, consent: undefined, link: 'javascript:alert(1)' });
  expect(Object.keys((await res.json()).errors).sort()).toEqual(['consent', 'link']);
});
test('works without JavaScript', async () => {
  expect((await apply(valid, { accept: 'text/html' })).headers.get('location')).toBe('/careers?sent=1');
});
test('deleting an application deletes its file; deleting a position keeps the application', async () => {
  await apply(valid);
  deletePosition(position.id);
  expect(listApplications()[0]).toMatchObject({ positionId: null, positionTitle: 'AI Engineer' });
  deleteApplication(listApplications()[0].id);
  expect(uploadedFiles()).toHaveLength(0);
});
```

Test helpers: `apply(fields, headers?)` builds a multipart Request and calls the route's `POST`; `uploadedFiles()` lists `DATA_DIR/uploads` (empty when the folder is missing); `fillApplication(page)` in `tests/e2e/helpers.ts` completes every required field with `resume.pdf`, and Task 8 reuses it.

```ts
// apply.spec.ts: route the POST through a 1-second delay
test('double-clicking sends one application', async ({ page }) => {
  let posts = 0;
  await page.route('**/api/applications', async r => { posts++; await new Promise(f => setTimeout(f, 1000)); await r.continue(); });
  await fillApplication(page);
  await page.getByRole('button', { name: 'Send application' }).dblclick();
  await expect(page.getByRole('status')).toContainText('Thank you');
  expect(posts).toBe(1);
});
```

- [ ] **Step 2: Run `npm test` and the apply browser test.** Expected: FAIL.
- [ ] **Step 3: Implement.** Reject by `Content-Length` over 6 MB before reading the body. Validate fields and resume together so all errors show at once. `createApplication` writes the file, inserts the row, and removes the file if the insert fails. `deleteApplication` removes the file first, then the row. The form uses `enctype="multipart/form-data"`, checks size in the browser before sending, and links the consent text to `/privacy`. Each expanded position has an "Apply for this position" link that selects it in the form.
- [ ] **Step 4: Run `npm run check` and `npm run build && npm run test:e2e`.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: add job applications`

---

### Task 7: Admin login

**Files:**
- Create: `src/lib/auth.ts`, `src/lib/require-admin.ts`, `src/app/admin/layout.tsx`, `src/app/admin/login/{page,LoginForm,actions}.tsx`, `src/app/admin/(protected)/{layout,page}.tsx`, `scripts/create-admin.ts`
- Test: `tests/unit/auth.test.ts`, `tests/e2e/admin-auth.spec.ts`

**Interfaces:**
- Consumes: `getDb`, `checkRateLimit`, `clientKey`
- Produces:
  - `hashPassword(password: string): Promise<string>`, `verifyPassword(password: string, stored: string): Promise<boolean>` (Node `scrypt`, N=2^17, r=8, p=1, random 16-byte salt, constant-time comparison)
  - `setAdminPassword(email: string, password: string): Promise<void>` (creates or resets; ends that admin's sessions; minimum 12 characters)
  - `login(email: string, password: string): Promise<string | null>` (session token), `getSessionAdmin(token: string | undefined, now?: number): { id: number; email: string } | null`, `logout(token: string): void`
  - `requireAdmin(): Promise<{ id: number; email: string }>`: reads the `admin_session` cookie, redirects to `/admin/login` when invalid

- [ ] **Step 1: Write the failing tests**

```ts
test('right password logs in, wrong password or unknown email does not', async () => {
  await setAdminPassword('a@example.com', 'correct horse battery');
  expect(await login('A@example.com', 'correct horse battery')).toMatch(/^[\w-]{43}$/);
  expect(await login('a@example.com', 'wrong')).toBeNull();
  expect(await login('b@example.com', 'wrong')).toBeNull();
});
test('sessions expire after 7 days and the raw token is not stored', async () => {
  await setAdminPassword('a@example.com', 'correct horse battery');
  const token = (await login('a@example.com', 'correct horse battery'))!;
  expect(getSessionAdmin(token)).toMatchObject({ email: 'a@example.com' });
  expect(getSessionAdmin(token, Date.now() + 7 * 864e5 + 1)).toBeNull();
  expect(JSON.stringify(getDb().prepare('SELECT * FROM sessions').all())).not.toContain(token);
});
test('resetting a password ends existing sessions', async () => {
  await setAdminPassword('a@example.com', 'correct horse battery');
  const token = (await login('a@example.com', 'correct horse battery'))!;
  await setAdminPassword('a@example.com', 'another long password');
  expect(getSessionAdmin(token)).toBeNull();
});
```

Browser tests: `/admin`, `/admin/applications` and `/admin/messages` each redirect to `/admin/login` when signed out; login then logout works; no public page contains a link to `/admin`.

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.** Cookie: `httpOnly`, `sameSite: 'lax'`, `path: '/admin'`, `secure` when `SITE_URL` starts with `https`. Unknown emails still run one hash so timing does not reveal accounts. Allow 5 failed attempts per visitor and email in 15 minutes (20 when the key is shared). The error is always `Email or password is incorrect.` `npm run create-admin -- <email>` asks for the password without showing it, or reads it from standard input when piped; it never takes it as an argument. The test global setup creates one admin.
- [ ] **Step 4: Run `npm run check` and `npm run build && npm run test:e2e`.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: add admin login`

---

### Task 8: Admin positions, applications and messages

**Files:**
- Create under `src/app/admin/(protected)/`: `positions/{page,actions,PositionForm}.tsx`, `positions/{new,[id]}/page.tsx`, `applications/{page,actions}.tsx`, `applications/[id]/page.tsx`, `messages/{page,actions}.tsx`, `messages/[id]/page.tsx`
- Create: `src/app/admin/applications/[id]/resume/route.ts`, `src/lib/content-disposition.ts`, `src/components/ConfirmButton.tsx`
- Modify: `src/lib/validation.ts` (`positionSchema`), `src/app/admin/(protected)/page.tsx`
- Test: `tests/unit/content-disposition.test.ts`, `tests/e2e/admin.spec.ts`

**Interfaces:**
- Consumes: `requireAdmin`, `getSessionAdmin`, and the data functions from Tasks 4 to 6
- Produces: `attachment(filename: string): string`

Limits: title 120, department 80, location 80, description 10000, requirements 5000; all required, plus `jobType` and an "Open" checkbox.

- [ ] **Step 1: Write the failing tests**

```ts
test('download names survive accents and cannot break the header', () => {
  expect(attachment('履歴書.pdf')).toBe(`attachment; filename="___.pdf"; filename*=UTF-8''${encodeURIComponent('履歴書.pdf')}`);
  expect(attachment('a"\r\nX: y.pdf')).not.toMatch(/[\r\n]/);
});
```

Browser tests, each using its own uniquely named position:
1. `add, edit and close a position`: a new open position appears on `/careers`, an edited title shows there, and closing it removes it.
2. `read an application`: apply as a visitor, open it in admin, download the resume and check that its bytes equal the fixture and `cache-control` is `private, no-store`.
3. `resume needs login`: requesting the same resume address without the cookie returns 401 and no file.
4. `delete an application`: confirm, it leaves the list, and the resume address returns 404.
5. `handle a message`: mark as handled, then delete.
6. `expired session while editing`: open the edit form, clear cookies, save; expect `/admin/login`, and the public title is unchanged.
7. `invalid position`: an empty title shows an error beside the field and keeps the other values.

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.** Every Server Action calls `await requireAdmin()` on its first line. The resume route checks `getSessionAdmin` and sends `application/octet-stream` with `attachment(...)`. Deletes ask for confirmation, naming the item. `/admin` shows open positions, applications and unhandled messages as three counts linking to their lists. Layout is plain tables and forms that remain usable on a phone.
- [ ] **Step 4: Run `npm run check` and `npm run build && npm run test:e2e`.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: add admin pages`

---

### Task 9: Accessibility, backup and handover

**Files:**
- Create: `scripts/backup.ts`, `src/lib/backup.ts`, `README.md`, `docs/deployment.md`
- Test: `tests/unit/backup.test.ts`, `tests/e2e/quality.spec.ts`

**Interfaces:**
- Produces: `backupTo(folder: string): Promise<string>` (creates a dated folder with `site.db`, made with better-sqlite3's `backup()`, and `uploads/`; returns its path)

- [ ] **Step 1: Write the failing backup test:** create an application, call `backupTo`, point `DATA_DIR` at the returned folder, and expect `listApplications()` to return it and its resume file to exist.
- [ ] **Step 2: Run it.** Expected: FAIL. Then implement `backupTo` and `npm run backup -- <folder>`. Expected: PASS.
- [ ] **Step 3: Write `quality.spec.ts`:** for every public page and the main admin pages, at 360, 820 and 1440 px: axe with tags `wcag2a, wcag2aa, wcag21aa, wcag22aa` reports no violations, `document.documentElement.scrollWidth <= innerWidth`, and there are no console errors.
- [ ] **Step 4: Run it and fix what it finds.** Expected: PASS.
- [ ] **Step 5: Prove branding can be swapped.** Temporarily change name, logo and accent in `src/config/site.ts`, rebuild, confirm the header, footer, page titles and buttons all change, then restore the file.
- [ ] **Step 6: Write the documents.** `README.md`, in plain language for the owner: run locally, create an admin, add a position, change name, logo, photos, video and testimonials. `docs/deployment.md`: one Linux server with Node 22, persistent `DATA_DIR`, `npm ci && npm run build && npm start` as a service, HTTPS reverse proxy that sets `X-Forwarded-For` with `TRUST_PROXY=1`, a request limit of 6 MB, scheduled backups stored elsewhere, and restore steps.
- [ ] **Step 7: Follow the README from a clean clone** in the scratchpad through a running site with one admin and one position. Fix any step that fails.
- [ ] **Step 8: Run `npm run check`, `npm run build && npm run test:e2e` and `npm audit --omit=dev`.** Expected: all pass, with no high or critical advisories left unexplained.
- [ ] **Step 9: Commit** `feat: add backup, quality checks and documentation`
