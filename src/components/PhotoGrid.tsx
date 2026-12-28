import { images as allImages, type ImageKey } from '@/content/media';
import { Photo } from './Photo';
import { SampleLabel } from './SampleLabel';

/** A row of photos, labelled as samples until every one of them is confirmed as real. */
export function PhotoGrid({ images }: { images: ImageKey[] }) {
  return (
    <div>
      <ul className={`grid gap-5 ${images.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
        {images.map((image) => (
          <li key={image}>
            <Photo image={image} sizes="(min-width: 640px) 34rem, 100vw" />
          </li>
        ))}
      </ul>
      {images.some((i) => allImages[i].status !== 'confirmed') && <SampleLabel text="Sample photos" className="mt-4" />}
    </div>
  );
}
