import { coreServices, type ServiceIcon } from '@/content/services';

const icons: Record<ServiceIcon, string> = {
  document: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 8v4M12 15.5v.01',
  chat: 'M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5',
  check: 'M5 4h14v16H5zM8.5 12.5l2.5 2.5 4.5-5.5',
  folder: 'M3 6h6l2 2h10v11H3zM3 12h18',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4.5 4.5',
};

export function ServiceGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {coreServices.map((service) => (
        <li key={service.title} className="rounded-md border border-line bg-white p-7">
          <svg aria-hidden viewBox="0 0 24 24" className="size-8 fill-none stroke-accent stroke-[1.5]" strokeLinecap="round" strokeLinejoin="round">
            <path d={icons[service.icon]} />
          </svg>
          <h3 className="mt-5 text-xl">{service.title}</h3>
          <p className="mt-2">{service.text}</p>
        </li>
      ))}
    </ul>
  );
}
