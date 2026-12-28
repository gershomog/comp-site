'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type PointerEvent } from 'react';
import { menus } from '@/content/menu';
import { MenuPanel } from './MenuPanel';

type Props = { open: string | null; setOpen: (label: string | null) => void };

/**
 * Menus that open when the mouse rests on them. Each name is also a normal link, and the arrow beside it
 * opens the same panel for people using a keyboard or a touch screen.
 */
export function DesktopMenu({ open, setOpen }: Props) {
  const path = usePathname();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const nav = useRef<HTMLElement>(null);

  const show = (label: string | null, delay = 0) => {
    clearTimeout(timer.current);
    if (delay) timer.current = setTimeout(() => setOpen(label), delay);
    else setOpen(label);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      clearTimeout(timer.current);
      // Do not leave the keyboard on a link that is about to disappear.
      if (nav.current?.contains(document.activeElement)) nav.current.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
      setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  // The short waits forgive a mouse that only passes over a menu or slips off it for a moment.
  const onMouse = (label: string | null, delay: number) => (event: PointerEvent) => {
    if (event.pointerType === 'mouse') show(label, delay);
  };

  return (
    <nav ref={nav} aria-label="Main" className="hidden self-stretch lg:flex">
      <ul className="flex">
        {menus.map((menu) => {
          const isOpen = open === menu.label;
          const id = `menu-${menu.label.toLowerCase()}`;
          return (
            <li
              key={menu.label}
              className="flex items-center px-2.5"
              onPointerEnter={onMouse(menu.label, open ? 120 : 60)}
              onPointerLeave={onMouse(null, 200)}
              onBlur={(event) => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) show(null);
              }}
            >
              <Link
                href={menu.href}
                onClick={() => show(null)}
                aria-current={menu.covers(path) ? 'page' : undefined}
                className={`py-2 text-[0.95rem] font-medium decoration-2 underline-offset-8 group-data-overlay/header:text-white group-data-overlay/header:focus-visible:outline-white aria-[current=page]:underline ${open && !isOpen ? 'text-control' : 'text-ink'}`}
              >
                {menu.label}
              </Link>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={isOpen ? id : undefined}
                aria-label={`${menu.label} menu`}
                onClick={(event) => {
                  // The mouse has already opened the panel by resting here, so a click must not close it again.
                  const byMouse = (event.nativeEvent as globalThis.PointerEvent).pointerType === 'mouse';
                  show(isOpen && !byMouse ? null : menu.label);
                }}
                className={`flex size-7 items-center justify-center rounded group-data-overlay/header:text-white group-data-overlay/header:focus-visible:outline-white ${open && !isOpen ? 'text-control' : 'text-ink'}`}
              >
                <svg aria-hidden viewBox="0 0 12 8" className={`w-2.5 fill-none stroke-current stroke-2 transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`}>
                  <path d="M1 1.5l5 5 5-5" />
                </svg>
              </button>
              {isOpen && <MenuPanel menu={menu} id={id} onSelect={() => show(null)} />}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
