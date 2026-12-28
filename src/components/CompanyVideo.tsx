import { companyVideo } from '@/content/media';

/**
 * A plain video player. preload="metadata" loads only the video's details up front:
 * without them, browsers ignore a click on the picture and only the small play button works.
 */
export function CompanyVideo() {
  const { src, poster, captions, title, width, height } = companyVideo;
  return (
    <video
      controls
      playsInline
      preload="metadata"
      poster={poster}
      width={width}
      height={height}
      aria-label={title}
      className="h-auto w-full rounded-md bg-black focus-visible:outline-white"
    >
      <source src={src} type="video/mp4" />
      {captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}
    </video>
  );
}
