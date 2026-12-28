import type { IconName } from '@/components/Icon';
import { anchor } from '@/lib/anchor';
import { about } from './about';
import { careers } from './careers';
import { home } from './home';
import { positions } from './positions';
import { coreServices, services } from './services';

export type MenuItem = { icon: IconName; label: string; text?: string; href: string };
export type Menu = {
  label: string;
  href: string;
  /** Which pages belong to this menu, so that it can be marked as the current one. */
  covers: (path: string) => boolean;
  /** Card at the start of the panel. The image is a file in public/, 544 by 340 or the same shape. */
  featured?: { heading: string; image: string; title: string; text: string; link: string; href: string };
  groups: { heading: string; wide?: boolean; items: MenuItem[] }[];
};

/** The menus at the top of every page. Services, industries and jobs follow their own content files. */
export const menus: Menu[] = [
  {
    label: 'Services',
    href: '/services',
    covers: (path) => path === '/services',
    featured: {
      heading: 'Overview',
      image: '/images/menu/services.svg',
      title: 'Our AI services',
      text: home.servicesIntro,
      link: 'See all services',
      href: '/services',
    },
    groups: [
      {
        heading: 'What we do',
        wide: true,
        items: coreServices.map(({ icon, title, text }) => ({ icon, label: title, text, href: `/services#${anchor(title)}` })),
      },
    ],
  },
  {
    label: 'Industries',
    href: '/services#industries',
    covers: (path) => path.startsWith('/services/'),
    groups: services.map((service) => ({
      heading: service.name,
      items: [
        { icon: service.icon, label: service.title, text: service.summary, href: `/services/${service.slug}` },
        ...service.solutions.map(({ icon, title }) => ({ icon, label: title, href: `/services/${service.slug}#${anchor(title)}` })),
      ],
    })),
  },
  {
    label: 'Company',
    href: '/about',
    covers: (path) => path === '/about',
    featured: { heading: 'Who we are', image: '/images/menu/company.svg', title: 'About us', text: about.intro, link: 'Learn more', href: '/about' },
    groups: [
      {
        heading: 'Get to know us',
        items: [
          { icon: 'book', label: 'Our story', text: 'Why we do this work', href: '/about#our-story' },
          { icon: 'star', label: 'What we value', text: 'The principles we work by', href: '/about#what-we-value' },
          { icon: 'people', label: 'Our team at work', text: 'A look inside the company', href: '/about#our-team' },
          { icon: 'mail', label: 'Contact', text: 'Ask a question or start a project', href: '/contact' },
        ],
      },
      {
        heading: 'Working with us',
        items: [
          { icon: 'steps', label: 'How we work', text: 'From the first idea to long-term support', href: '/services#how-we-work' },
          { icon: 'lock', label: 'Security and responsible AI', text: 'How we handle data and decisions', href: '/#security' },
          { icon: 'quote', label: 'Partner perspectives', text: 'What our partners say', href: '/#partners' },
        ],
      },
    ],
  },
  {
    label: 'Careers',
    href: '/careers',
    covers: (path) => path.startsWith('/careers'),
    featured: { heading: 'Join our team', image: '/images/menu/careers.svg', title: 'Working here', text: careers.intro, link: 'Visit careers', href: '/careers' },
    groups: [
      {
        heading: 'Open positions',
        items: positions.map((p) => ({
          icon: 'briefcase' as const,
          label: p.title,
          text: `${p.department} · ${p.location} · ${p.jobType}`,
          href: `/careers#job-${p.slug}`,
        })),
      },
      {
        heading: 'Your application',
        items: [
          { icon: 'star' as const, label: 'Why work here', text: 'What you can expect from us', href: '/careers#why-work-here' },
          { icon: 'document' as const, label: 'Apply now', text: 'For an open position or a general application', href: '/careers#apply' },
        ],
      },
    ].filter((group) => group.items.length > 0),
  },
];
