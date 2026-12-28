import Image from 'next/image';
import Link from 'next/link';
import type { Menu, MenuItem } from '@/content/menu';
import { Icon } from './Icon';

const heading = 'text-xs font-semibold tracking-wider text-body uppercase';

export function MenuItemLink({ item, onSelect }: { item: MenuItem; onSelect: () => void }) {
  return (
    <Link href={item.href} onClick={onSelect} className="group/item flex items-center gap-3 rounded-lg p-2 hover:bg-tint">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-ink transition-colors group-hover/item:bg-accent group-hover/item:text-white">
        <Icon name={item.icon} className="size-5" />
      </span>
      <span>
        <span className="block leading-snug font-medium text-ink">{item.label}</span>
        {item.text && <span className="mt-0.5 block text-[0.8125rem] leading-snug text-body">{item.text}</span>}
      </span>
    </Link>
  );
}

/** The wide panel under a menu on large screens: an optional picture card, then groups of links. */
export function MenuPanel({ menu, id, onSelect }: { menu: Menu; id: string; onSelect: () => void }) {
  const { featured, groups } = menu;
  return (
    <div
      id={id}
      className={`absolute top-full left-8 flex max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-b-2xl bg-white shadow-xl transition-opacity duration-150 motion-reduce:transition-none starting:opacity-0 ${featured ? 'right-8' : 'w-[46rem]'}`}
    >
      {featured && (
        <div className="w-80 shrink-0 bg-tint p-7">
          <p className={heading}>{featured.heading}</p>
          <Image src={featured.image} alt="" width={272} height={170} unoptimized className="mt-4 aspect-8/5 w-full rounded-xl object-cover" />
          <p className="mt-4 text-lg font-semibold text-ink">{featured.title}</p>
          <p className="mt-1 text-sm">{featured.text}</p>
          <Link href={featured.href} onClick={onSelect} className="mt-3 inline-flex items-center gap-2 py-1 text-sm font-semibold text-accent hover:underline">
            {featured.link}
            <svg aria-hidden viewBox="0 0 16 12" className="w-3.5 fill-none stroke-current stroke-2">
              <path d="M1 6h13M9.5 1.5L14 6l-4.5 4.5" />
            </svg>
          </Link>
        </div>
      )}
      <div className="grid flex-1 grid-cols-2 gap-x-6 p-7">
        {groups.map((group) => (
          <div key={group.heading} className={group.wide ? 'col-span-2' : ''}>
            <p className={`px-2 ${heading}`}>{group.heading}</p>
            <ul className={`mt-3 gap-x-6 gap-y-2 ${group.wide ? 'grid grid-cols-2' : 'space-y-2'}`}>
              {group.items.map((item) => (
                <li key={item.href}>
                  <MenuItemLink item={item} onSelect={onSelect} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
