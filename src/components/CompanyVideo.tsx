'use client';

import Image from 'next/image';
import { useState } from 'react';
import { companyVideo } from '@/content/media';

/** Shows a still image first, so the video is only downloaded by people who play it. */
export function CompanyVideo() {
  const [playing, setPlaying] = useState(false);
  const { src, poster, captions, title } = companyVideo;

  if (playing)
    return (
      <video controls autoPlay playsInline poster={poster} aria-label={title} className="aspect-video w-full rounded-md bg-ink">
        <source src={src} type="video/mp4" />
        <track kind="captions" src={captions} srcLang="en" label="English" default />
      </video>
    );

  return (
    <button type="button" onClick={() => setPlaying(true)} className="group relative block w-full overflow-hidden rounded-md">
      <Image src={poster} alt="" width={1280} height={720} sizes="(min-width: 1024px) 42rem, 100vw" className="aspect-video w-full object-cover" />
      <span className="absolute bottom-4 left-4 flex min-h-11 items-center gap-3 rounded-md bg-white px-5 font-semibold text-ink group-hover:text-accent">
        <svg aria-hidden viewBox="0 0 12 14" className="h-3.5 fill-current">
          <path d="M0 0l12 7-12 7z" />
        </svg>
        Play video: {title}
      </span>
    </button>
  );
}
