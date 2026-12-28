import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/config/site';

export function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center text-xl font-bold tracking-tight text-ink group-data-overlay/header:focus-visible:outline-white">
      {site.logo ? (
        <Image {...site.logo} alt={site.name} className="h-6 w-auto sm:h-8 lg:group-data-overlay/header:brightness-0 lg:group-data-overlay/header:invert" unoptimized />
      ) : (
        site.name
      )}
    </Link>
  );
}
