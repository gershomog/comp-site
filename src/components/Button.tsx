import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

const base =
  'inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-[0.95rem] font-semibold transition-colors disabled:opacity-60';
const variants = {
  primary: 'bg-accent text-white hover:bg-accent-dark',
  secondary: 'border border-control bg-white text-ink hover:border-accent hover:text-accent',
  outline: 'border-2 border-white text-white hover:bg-white hover:text-ink focus-visible:outline-white',
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  variant?: keyof typeof variants;
  children: ReactNode;
};

export function Button({ href, variant = 'primary', className = '', children, ...rest }: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;
  return href ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
