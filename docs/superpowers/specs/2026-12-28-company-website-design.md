# Company Website: Design

Date: 2026-12-28
Status: draft, awaiting owner approval

Labels used below: **[Owner]** = the owner said this. **[Proposed]** = our call, open to correction.

## 1. Intent

The company provides AI solutions to tech partners, especially in finance and insurance, and hires talented candidates. [Owner] The website serves both halves of the business:

1. Convince technology companies serving finance and insurance that this is a safe, capable AI partner, and get them to make contact.
2. Show candidates that this is a good place to work, and get them to apply for open jobs.

The first is the main focus. Careers is one ordinary page of a company website, not a job board product. [Owner]

The site should look professional: credible and established. The owner explicitly does not want a site whose aim is to be beautiful or fascinating. [Owner]

Reference: https://aitalenthunt.com/ [Owner]. We borrow its clear audience paths, sectioned pages and level of polish. We do not copy its text, images, branding or recruitment-agency model. Only its text and structure have been reviewed so far, not its colors, fonts or spacing. The builder should view it in a browser before settling the visual design.

## 2. Goals

- A visitor can tell within one screen what the company does and for whom.
- Careers is easy to find: in the main navigation and in a short homepage section. [Owner: openings must be visible, but it is just a careers page]
- Pictures, video and testimonials are used throughout to build credibility. [Owner]
- Staff manage jobs, applications and messages without a developer.
- Company name, logo and accent color can be swapped in one place. The owner will supply name and logo after the site is built. [Owner]

## 3. Non-goals (first version)

- Employer or partner accounts, or third parties posting jobs
- Candidate accounts
- Editing general page text through the admin
- Blog, newsletter, multiple languages, live chat
- Payments
- Job search, filters, a job list on the homepage, or separate pages per job
- Interview scheduling or applicant-tracking workflow

## 4. Anti-goals

- Looking like a recruitment agency or a job board
- Flashy effects: heavy animation, gradients everywhere, sci-fi "AI" imagery
- Invented facts presented as real: testimonials, client names or logos, certifications, statistics, office locations
- Applicant resumes reachable by anyone who is not logged in

## 5. Approaches considered

| Approach | Trade-off |
|---|---|
| **A. Custom site with its own admin page (chosen by owner)** | Careers fully integrated, no hiring-tool subscription. The company is responsible for hosting and data security. |
| B. WordPress with a job board plugin | Staff could edit every page, but a more generic look and regular plugin security updates. |
| C. Custom site with an outside hiring service | Least maintenance and strong applicant tracking, but usually a monthly fee, and applying may leave the site. |

## 6. Public pages

Navigation on every page: Services, Careers, About, Contact, and a "Talk to us" button. The menu collapses on phones.

### Home

1. Hero: one-sentence statement of what the company does, photo or video, buttons "Our services" (primary) and "Careers" (secondary)
2. Who we help: tech partners in finance and insurance
3. Services overview: AI for financial services, AI for insurance
4. How we work: short numbered steps
5. Security, privacy and responsible AI summary
6. Company video and team/office photos
7. Testimonials: partners and team members
8. Short careers section: one or two sentences, a photo and a link to the Careers page
9. Closing contact section

### Services

- Overview page, plus one page each for Financial services and Insurance.
- Each industry page: problems addressed, example solutions, how an engagement works, security notes, contact button.
- Draft example solutions, all requiring owner confirmation before launch:
  - Financial services: document processing, fraud and anomaly detection support, customer service assistants, compliance review support
  - Insurance: claims intake and triage, underwriting support, policy document search, customer service assistants
- Security and responsible AI section describes practices in general terms, marked for owner confirmation. Certifications are listed only if the owner confirms they are held.

### Careers

One page:

- Why work here, team photos, team testimonials
- Simple list of open positions: title, department, location, job type. Selecting one expands its description and requirements on the same page, and each has its own link so it can be shared.
- One application form on the page: position (chosen from the open positions, or "General application"), full name, email, phone (optional), LinkedIn or portfolio link (optional), resume (required, PDF or DOCX, up to 5 MB), message (optional), privacy consent (required)
- With no open positions, a short message invites general applications
- Positions are for the company's own team, not placements with partners. [Proposed; assumption 1]

### About

Company story, what we value, team photos, video. Text is draft, marked for owner confirmation.

### Contact

Form: name, work email, company, subject (Partnership, Careers, Other), message. Contact details come from the site settings file.

### Privacy policy

Draft page covering what the forms collect, why, how long it is kept, and how to request deletion. Marked as needing legal review before launch.

## 7. Admin

At `/admin`, not linked from public pages and excluded from search engines.

- **Login:** email and password. Accounts are created by a command-line script; there is no public sign-up. All admins have the same permissions. A forgotten password is reset with the same script.
- **Positions:** add, edit, open or close, delete. Closed positions disappear from the Careers page. Deleting a position keeps its applications, with the title saved on each one.
- **Applications:** list, detail view, resume download, delete. Deleting also removes the resume file.
- **Messages:** list, read, mark as handled, delete.
- **Email notifications:** when email settings are configured, new applications and messages send a notice to one company address without attaching the resume. Without them, everything still appears in the admin, and submissions never fail because an email did.

## 8. Look and feel

- Light background, dark neutral text, one restrained accent color (deep blue by default), used mainly for buttons and links
- One clear sans-serif typeface, hosted with the site
- Consistent grid, generous spacing, simple borders over heavy shadows
- Animation limited to small hover and focus feedback
- Works from 360 px phones to large desktops
- Meets WCAG 2.2 AA for contrast, keyboard use, labels and focus

## 9. Media and placeholder content

- **Photos:** licensed-for-commercial-use stock photos of realistic offices, teams and work, stored with the site, with source and license recorded in a credits file. The owner replaces them with real photos when available.
- **Video:** one main company video slot. It loads only when played, has a poster image and supports captions. Until the owner supplies a video, use one short stock clip labelled as sample.
- **Testimonials:** sample entries visibly labelled "Sample testimonial", with no real or realistic names or companies.
- **Company name:** "Company Name" with a simple neutral text logo.
- **Positions:** two or three sample positions, clearly marked as samples, added by a separate command and not present in a fresh production setup.
- **Launch checklist:** a file listing every placeholder and unconfirmed claim. A command reports any placeholders that remain.

## 10. Technical design [Proposed]

- **Next.js with TypeScript and Tailwind CSS:** public site, admin and form handling in one project
- **SQLite database** and a private uploads folder outside the public files. This suits a small company's traffic and needs no separate database service.
- **Hosting:** one small server or container with persistent storage. Serverless hosting that discards local files is not suitable. The provider is not chosen yet. Building and local running do not depend on it.
- **Site settings:** one file for name, logo, accent color, contact details and social links
- **Page content:** testimonials, services and media references live in structured content files, separate from layout code

### Security and privacy

- Passwords hashed with a modern algorithm; sessions in secure, HTTP-only cookies; login attempts rate-limited
- Every admin page and action checks login on the server
- Resumes stored under random names, checked by size and actual file type, served only to logged-in admins as downloads
- All input validated on the server; position descriptions cannot inject scripts
- Public forms protected by rate limits and a hidden spam trap field
- Secrets kept in environment settings, never in the code
- Applications kept until an admin deletes them. The retention period is set in the pre-launch legal review.
- Documented backup and restore steps for the database and uploads folder

### Errors

- Form errors appear beside the field and keep what the visitor typed (browsers require the resume to be chosen again after a page reload)
- Friendly pages for "not found" and unexpected errors
- If saving an application fails partway, no orphaned record or file is left behind, and the visitor is told to try again

## 11. Testing

- Automated tests for open/closed position visibility, form validation, upload checks and admin access control
- Browser tests for the main journeys: send a contact message, apply for a position, log in, add and close a position, read an application
- Visual check of each page at phone, tablet and desktop widths, plus an automated accessibility check

## 12. Done means

- Both journeys, partner contact and job application, work end to end on a local machine
- Staff can add a position and see it on the Careers page without touching code
- Changing the settings file updates the name, logo and accent color everywhere
- Tests pass, and setup, backup and deployment steps are documented

Going live is a separate step: it needs hosting, a domain, the real branding and a completed launch checklist.

## 13. Assumptions, open to correction

1. People hired join the company's own team. Placement with partners would need consent to share resumes with third parties and different Careers copy.
2. The countries the company operates in and hires from are not known yet. Location is plain text on each position, and privacy and retention rules are left to the pre-launch legal review.

## 14. Changes after the first version

- 2026-12-29 [Owner]: services are six short cards, one sentence each, with short industry pages. No worked examples or long explanations. No sample tags on photos, video or testimonials; testimonial slots say a quote will appear there, and the launch check still lists them.

## 15. Left to the builder

Exact copy drafts, page spacing and component design, icon set, choice of typeface, library choices within the stack above, photo selection, and code structure.
