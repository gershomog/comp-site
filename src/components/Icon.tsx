const icons = {
  document: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 8v4M12 15.5v.01',
  chat: 'M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5',
  check: 'M5 4h14v16H5zM8.5 12.5l2.5 2.5 4.5-5.5',
  folder: 'M3 6h6l2 2h10v11H3zM3 12h18',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5',
  bank: 'M3 9l9-5 9 5zM5 9v8M10 9v8M14 9v8M19 9v8M3 20h18M4 17h16',
  umbrella: 'M12 3v1M3 13a9 9 0 0 1 18 0zM12 13v5.5a2 2 0 0 1-4 0',
  book: 'M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z',
  people: 'M9 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2.5 20c0-4 2.5-6 6.5-6s6.5 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6M18 14.5c2.3.8 3.5 2.6 3.5 5.5',
  steps: 'M4 20v-5h5v-5h5V5h6M4 20h16V5',
  lock: 'M5 11h14v10H5zM8 11V7.5a4 4 0 0 1 8 0V11M12 15v2.5',
  quote: 'M10 6c-3.5.5-6 3-6 7v5h6v-6H6.5M20 6c-3.5.5-6 3-6 7v5h6v-6h-3.5',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  briefcase: 'M3 8h18v12H3zM9 8V4.5h6V8M3 13h18M12 12v2.5',
};

export type IconName = keyof typeof icons;

export function Icon({ name, className = 'size-8' }: { name: IconName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`fill-none stroke-current stroke-[1.5] ${className}`} strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name]} />
    </svg>
  );
}
