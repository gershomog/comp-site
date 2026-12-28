import Image from 'next/image';
import { images, type ImageKey } from '@/content/media';

type Props = { image: ImageKey; sizes: string; className?: string; preload?: boolean };

export function Photo({ image, sizes, className = 'aspect-3/2', preload = false }: Props) {
  const { src, alt, width, height } = images[image];
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      className={`w-full rounded-md object-cover ${className}`}
    />
  );
}
