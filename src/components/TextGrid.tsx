import { anchor } from '@/lib/anchor';

type Props = { items: { title: string; text: string }[]; columns?: 2 | 3 };

export function TextGrid({ items, columns = 2 }: Props) {
  return (
    <ul className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${columns === 3 ? 'lg:grid-cols-3' : ''}`}>
      {items.map((item) => (
        <li key={item.title} id={anchor(item.title)} className="border-t border-control/50 pt-5">
          <h3 className="text-xl">{item.title}</h3>
          <p className="mt-2">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
