'use client';

import { useEffect } from 'react';

function openPosition(hash: string): HTMLDetailsElement | null {
  const target = document.getElementById(hash.slice(1));
  if (!(target instanceof HTMLDetailsElement)) return null;
  target.open = true;
  return target;
}

/** Opens the position named in the page address, such as /careers#job-ai-engineer. */
export function OpenLinkedPosition() {
  useEffect(() => {
    const open = () => openPosition(location.hash)?.scrollIntoView();
    // Menu links change the address without the browser announcing it. The link itself does the scrolling.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#job-"]');
      if (link) openPosition(link.hash);
    };
    open();
    window.addEventListener('hashchange', open);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', open);
      document.removeEventListener('click', onClick);
    };
  }, []);
  return null;
}
