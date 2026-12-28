import { Button } from './Button';
import { Container } from './Container';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';
import { NavLink } from './NavLink';
import { navLinks } from './nav-links';

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <Container className="flex min-h-18 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
          <Button href="/contact">Talk to us</Button>
        </nav>
        <MobileMenu />
      </Container>
    </header>
  );
}
