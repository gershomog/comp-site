# Before the website goes live

Run `npm run check:launch` at any time to see which content is still a placeholder or unconfirmed.
When an item is finished, change its `status` to `'confirmed'` in the file named below.

## Branding and content

- [x] Company name and logo
- [ ] Email, phone, address and accent color: `src/config/site.ts`
- [ ] Home page text: `src/content/home.ts`
- [ ] Services. Keep only the solutions you really offer: `src/content/services.ts`
- [ ] Security statements match what you really do. List a certification only if you hold it.
- [ ] Company story and values: `src/content/about.ts`
- [ ] Careers page text: `src/content/careers.ts`
- [ ] Real testimonials, used with permission: `src/content/testimonials.ts`
- [ ] Company video: confirm you own it or have permission to use everything in it, including the music
- [ ] Real photos: `src/content/media.ts`
- [ ] Sample positions removed in the admin area, and real ones added

## Legal

- [ ] Privacy policy reviewed by a lawyer for the countries you operate in and hire from: `src/content/privacy.ts`
- [ ] Decide how long applications and messages are kept, and delete older ones regularly
- [ ] Check whether local rules require salary ranges in job postings

## Going live

- [ ] Hosting chosen, with permanent storage
- [ ] Domain name and HTTPS set up, and `SITE_URL` set to the public address
- [ ] Admin accounts created with strong passwords
- [ ] Email notices configured and tested
- [ ] Backups scheduled, stored on another machine, and a restore tested
- [ ] One test message and one test application sent on the live site, then deleted
