import type { ImageKey } from '@/content/media';
import { Photo } from './Photo';

export function PhotoGrid({ images }: { images: ImageKey[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-3">
      {images.map((image) => (
        <li key={image}>
          <Photo image={image} sizes="(min-width: 640px) 34rem, 100vw" />
        </li>
      ))}
    </ul>
  );
}
