'use client';

import { useEffect, useRef, useState } from 'react';
import { menus } from '@/content/menu';
import { Button } from './Button';
import { MenuItemLink } from './MenuPanel';

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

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
    <div className="ml-auto lg:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls={open ? 'phone-menu' : undefined}
        onClick={() => setOpen(!open)}
        className="min-h-11 rounded-md border border-control px-4 font-medium text-ink"
      >
        Menu
      </button>
      {open && (
        <nav
          id="phone-menu"
          aria-label="Phone"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-white px-5 pb-6 shadow-lg sm:px-8"
        >
          {menus.map(({ label, featured, groups }) => (
            <details key={label} name="phone-menu" className="group/menu border-b border-line">
              <summary className="flex min-h-14 items-center justify-between text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                {label}
                <svg aria-hidden viewBox="0 0 12 8" className="mr-2 w-3 fill-none stroke-current stroke-2 transition-transform group-open/menu:rotate-180 motion-reduce:transition-none">
                  <path d="M1 1.5l5 5 5-5" />
                </svg>
              </summary>
              <div className="space-y-5 pb-5">
                {featured && (
                  <MenuItemLink item={{ icon: 'folder', label: featured.title, text: featured.link, href: featured.href }} onSelect={close} />
                )}
                {groups.map((group) => (
                  <div key={group.heading}>
                    <p className="px-2 text-xs font-semibold tracking-wider uppercase">{group.heading}</p>
                    <ul className="mt-2 space-y-1">
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <MenuItemLink item={item} onSelect={close} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          ))}
          <div onClick={close}>
            <Button href="/contact" className="mt-6 w-full">
              Talk to us
            </Button>
          </div>
        </nav>
      )}
    </div>
  );
}
