import type { ImageKey } from '@/content/media';
import { CompanyVideo } from './CompanyVideo';
import { Photo } from './Photo';

/** The company video and three photos, all the same size, two to a row. */
export function VideoAndPhotos({ images }: { images: [ImageKey, ImageKey, ImageKey] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <CompanyVideo />
      {images.map((image) => (
        <Photo
          key={image}
          image={image}
          sizes="(min-width: 640px) 34rem, 100vw"
          className="aspect-1280/684"
        />
      ))}
    </div>
  );
}
