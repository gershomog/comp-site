import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/config/site';

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center text-xl font-bold tracking-tight text-ink">
      {site.logo ? (
        <Image {...site.logo} alt={site.name} className="h-10 w-auto" unoptimized />
      ) : (
        site.name
      )}
    </Link>
  );
}
