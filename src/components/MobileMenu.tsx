'use client';

import { useEffect, useRef, useState } from 'react';
import { NavLink } from './NavLink';
import { navLinks } from './nav-links';

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="phone-menu"
        onClick={() => setOpen(!open)}
        className="min-h-11 rounded-md border border-control px-4 font-medium text-ink"
      >
        Menu
      </button>
      <nav
        id="phone-menu"
        aria-label="Phone"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pb-4 shadow-sm"
      >
        {[...navLinks, { href: '/contact', label: 'Talk to us' }].map((link) => (
          <NavLink
            key={link.label}
            {...link}
            onClick={() => setOpen(false)}
            className="block border-t border-line py-3 first:border-t-0"
          />
        ))}
      </nav>
    </div>
  );
}
