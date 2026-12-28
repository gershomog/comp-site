'use client';

import { useSyncExternalStore } from 'react';

const never = () => () => {};

/** False until the page's scripts are running. Until then, the browser handles forms by itself. */
export function useHydrated(): boolean {
  return useSyncExternalStore(never, () => true, () => false);
}
