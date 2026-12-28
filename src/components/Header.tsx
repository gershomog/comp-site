'use client';

import { useEffect, useState } from 'react';
import { Button } from './Button';
import { Container } from './Container';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { NavLink } from './NavLink';
import { navLinks } from './nav-links';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // On wide screens the menu sits on the page’s opening picture until the visitor scrolls.
  const overlay = !scrolled;
  return (
    <header
      data-overlay={overlay || undefined}
      className="group/header sticky top-0 z-20 border-b border-line bg-white md:data-overlay:relative md:data-overlay:border-transparent md:data-overlay:bg-transparent"
    >
      <Container className="flex min-h-18 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              {...link}
              className="py-2 group-data-overlay/header:text-white group-data-overlay/header:aria-[current=page]:text-white group-data-overlay/header:underline-offset-8 group-data-overlay/header:hover:underline group-data-overlay/header:focus-visible:outline-white"
            />
          ))}
          {/* No fade: halfway between the two styles the text would be unreadable. */}
          <Button href="/contact" variant={overlay ? 'secondary' : 'primary'} className="duration-0 group-data-overlay/header:focus-visible:outline-white">
            Talk to us
          </Button>
        </nav>
        <MobileMenu />
      </Container>
    </header>
  );
}
