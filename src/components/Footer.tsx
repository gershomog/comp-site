import Link from 'next/link';
import { site } from '@/config/site';
import { Container } from './Container';
import { navLinks } from './nav-links';

export function Footer() {
  const { email, phone, address } = site.contact;
  return (
    <footer className="bg-ink text-slate-300">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="text-lg font-bold text-white">{site.name}</p>
          <p className="mt-3 max-w-sm">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            {[...navLinks, { href: '/privacy', label: 'Privacy policy' }].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-block py-0.5 hover:text-white hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="space-y-2 not-italic">
          <a href={`mailto:${email}`} className="block break-words hover:text-white hover:underline">
            {email}
          </a>
          {phone && (
            <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="block hover:text-white hover:underline">
              {phone}
            </a>
          )}
          {address && <p className="whitespace-pre-line">{address}</p>}
          {site.social.map((s) => (
            <a key={s.url} href={s.url} rel="noopener" className="block hover:text-white hover:underline">
              {s.label}
            </a>
          ))}
        </address>
      </Container>
      <Container className="text-sm">
        <p className="border-t border-slate-700 py-6">© {site.name}. All rights reserved.</p>
      </Container>
    </footer>
  );
}
