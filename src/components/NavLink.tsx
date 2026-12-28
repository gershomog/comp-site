'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = { href: string; label: string; className?: string; onClick?: () => void };

export function NavLink({ href, label, className = 'py-2', onClick }: Props) {
  const path = usePathname();
  const current = path === href || path.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={current ? 'page' : undefined}
      className={`text-[0.95rem] font-medium text-ink hover:text-accent aria-[current=page]:text-accent aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8 ${className}`}
    >
      {label}
    </Link>
  );
}
