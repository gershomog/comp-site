import { coreServices } from '@/content/services';
import { anchor } from '@/lib/anchor';
import { Icon } from './Icon';

export function ServiceGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {coreServices.map((service) => (
        <li key={service.title} id={anchor(service.title)} className="rounded-md border border-line bg-white p-7">
          <Icon name={service.icon} className="size-8 text-accent" />
          <h3 className="mt-5 text-xl">{service.title}</h3>
          <p className="mt-2">{service.text}</p>
        </li>
      ))}
    </ul>
  );
}
