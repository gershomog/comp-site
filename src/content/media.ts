import type { ReviewStatus } from '@/config/site';

export type ImageKey =
  | 'clientMeeting'
  | 'officeTower'
  | 'documentReview'
  | 'teamAtScreen'
  | 'developers'
  | 'partnership'
  | 'teamAroundLaptop'
  | 'planningSession'
  | 'office';

export type SiteImage = { src: string; alt: string; width: number; height: number; status: ReviewStatus };

/** Replace a photo by putting the new file in public/images and updating its entry here. */
export const images: Record<ImageKey, SiteImage> = {
  clientMeeting: { src: '/images/client-meeting.jpg', alt: 'Four colleagues in business dress talking around a meeting table', width: 1800, height: 1013, status: 'placeholder' },
  officeTower: { src: '/images/office-tower.jpg', alt: 'Glass office tower against a clear blue sky', width: 1800, height: 1440, status: 'placeholder' },
  documentReview: { src: '/images/document-review.jpg', alt: 'Two people going through printed forms at a table', width: 1800, height: 1200, status: 'placeholder' },
  teamAtScreen: { src: '/images/team-at-screen.jpg', alt: 'Four team members reviewing work on a computer screen', width: 1800, height: 1013, status: 'placeholder' },
  developers: { src: '/images/developers.jpg', alt: 'Two software developers working at monitors showing code', width: 1800, height: 1200, status: 'placeholder' },
  partnership: { src: '/images/partnership.jpg', alt: 'Two business people shaking hands across a table', width: 1800, height: 1013, status: 'placeholder' },
  teamAroundLaptop: { src: '/images/team-around-laptop.jpg', alt: 'Six colleagues gathered around a laptop in an open office', width: 1800, height: 1013, status: 'placeholder' },
  planningSession: { src: '/images/planning-session.jpg', alt: 'A team member presenting a plan on a whiteboard to three colleagues', width: 1800, height: 1350, status: 'placeholder' },
  office: { src: '/images/office.jpg', alt: 'Bright office with a round table and glass-walled meeting rooms', width: 1800, height: 1350, status: 'placeholder' },
};

export const companyVideo: {
  src: string;
  poster: string;
  /** Path to a .vtt file. Needed when the video contains speech. */
  captions: string | null;
  title: string;
  heading: string;
  text: string;
  width: number;
  height: number;
  status: ReviewStatus;
} = {
  // Smaller copy of logo-video.mp4, with sound that plays in every browser. The site needs this file.
  src: '/video/logo-video-web.mp4',
  poster: '/video/company-poster.jpg',
  captions: null,
  title: 'Company video',
  heading: 'How we see AI',
  text: 'AI creates value when people apply it with judgment, experience and care.',
  width: 1280,
  height: 684,
  status: 'unconfirmed',
};
