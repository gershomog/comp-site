'use client';

import { useEffect, useState } from 'react';
import { Button } from './Button';
import { Container } from './Container';
import { DesktopMenu } from './DesktopMenu';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // On wide screens the menu sits on the page’s opening picture until the visitor scrolls or opens a menu.
  const overlay = !scrolled && !open;
  return (
    <>
      <header
        data-overlay={overlay || undefined}
        className={`group/header top-0 z-20 border-b border-line bg-white lg:data-overlay:border-transparent lg:data-overlay:bg-transparent ${scrolled ? 'sticky' : 'sticky lg:relative'}`}
      >
        <Container className="relative flex min-h-18 items-center gap-6">
          <Logo />
          <DesktopMenu open={open} setOpen={setOpen} />
          {/* No fade: halfway between the two styles the text would be unreadable. */}
          <div className="ml-auto hidden lg:block">
            <Button href="/contact" variant={overlay ? 'secondary' : 'primary'} className="duration-0 group-data-overlay/header:focus-visible:outline-white">
              Talk to us
            </Button>
          </div>
          <MobileMenu />
        </Container>
      </header>
      {/* Dims the page behind an open menu. A tap on it closes the menu. */}
      {open && (
        <div
          aria-hidden
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-10 bg-ink/60 transition-opacity duration-150 motion-reduce:transition-none starting:opacity-0"
        />
      )}
    </>
  );
}
