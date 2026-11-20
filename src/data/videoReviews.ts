/**
 * Customer video reviews and reels shown in the "What our customers say" carousel.
 *
 * To add a video, paste its YouTube link into `url` — regular videos and Shorts both work:
 *   https://www.youtube.com/watch?v=VIDEO_ID
 *   https://youtu.be/VIDEO_ID
 *   https://www.youtube.com/shorts/VIDEO_ID
 * Set `format: 'short'` for vertical reels so they display in 9:16.
 */
export interface VideoReview {
  url: string;
  title: string;
  /** Who made it, e.g. a food blogger or customer. */
  creator?: string;
  format: 'short' | 'video';
}

export const videoReviews: VideoReview[] = [
  {
    url: 'https://www.youtube.com/watch?v=FKt5Zv5wfnA',
    title: 'People queue from 5 pm for our Veg Mutton',
    creator: 'Harshit Vlogs',
    format: 'video',
  },
];

/** Extract the 11-character video id from any common YouTube URL. */
export function youtubeId(url: string): string | null {
  const match = /(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([\w-]{11})/.exec(url);
  return match ? match[1] : null;
}
