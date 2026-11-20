import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { InstagramIcon, YouTubeIcon } from '@/assets/icons/BrandIcons';
import { type VideoReview, videoReviews, youtubeId } from '@/data/videoReviews';
import { SOCIAL } from '@/utils/constants';
import { cn } from '@/utils/cn';

const cardSize = {
  short: 'aspect-[9/16] w-[62vw] max-w-[16rem]',
  video: 'h-[15rem] w-[85vw] max-w-[40rem] sm:h-[22.5rem]',
};

/** One click-to-play video card. Nothing loads from YouTube until play is pressed. */
function VideoCard({ video }: { video: VideoReview }) {
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(video.url);
  if (!id) return null;

  return (
    <li
      className={cn(
        'relative shrink-0 snap-start overflow-hidden rounded-card bg-ink-900 shadow-warm-lg',
        cardSize[video.format],
      )}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 text-left"
          aria-label={`Play video: ${video.title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition duration-700 ease-out-soft group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-ink-950/10" />
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-pill bg-white/90 px-3 py-1 text-xs font-bold text-ink-900 backdrop-blur">
            <YouTubeIcon size={14} className="text-[#FF0000]" />
            {video.format === 'short' ? 'Reel' : 'Video'}
          </span>
          <span className="absolute inset-0 grid place-items-center">
            <span className="relative grid size-16 place-items-center rounded-full">
              <span
                aria-hidden="true"
                className="animate-ping-slow absolute inset-0 rounded-full bg-orange-400/60"
              />
              <span className="relative grid size-16 place-items-center rounded-full bg-flame text-ink-950 shadow-glow transition duration-300 ease-spring group-hover:scale-115">
                <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
              </span>
            </span>
          </span>
          <span className="absolute inset-x-0 bottom-0 p-5">
            <span className="block font-display text-lg leading-snug font-bold text-cream-50 sm:text-xl">
              {video.title}
            </span>
            {video.creator && (
              <span className="mt-1 block text-sm text-cream-200/80">by {video.creator}</span>
            )}
          </span>
        </button>
      )}
    </li>
  );
}

export function VideoReel() {
  const trackRef = useRef<HTMLUListElement>(null);

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        aria-label="Customer video reviews"
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] items-end gap-4 overflow-x-auto px-4 pt-2 pb-6 sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {videoReviews.map((video) => (
          <VideoCard key={video.url} video={video} />
        ))}

        {/* Invite card */}
        <li className="relative flex h-[15rem] w-[70vw] max-w-[18rem] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-card bg-flame p-6 text-ink-950 shadow-warm-lg sm:h-[22.5rem]">
          <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-60" />
          <div className="relative">
            <p className="font-display text-2xl leading-tight font-extrabold sm:text-3xl">
              Made a reel about us?
            </p>
            <p className="mt-2 text-sm font-semibold text-ink-900/80">
              Tag <strong>@{SOCIAL.instagramHandle}</strong> and you could be featured here.
            </p>
          </div>
          <div className="relative flex flex-wrap gap-2">
            <a
              href={SOCIAL.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-pill bg-ink-900 px-4 text-sm font-bold text-cream-50 transition duration-300 ease-spring hover:-translate-y-0.5 active:scale-95"
            >
              <InstagramIcon size={18} />
              Instagram
            </a>
            <a
              href={SOCIAL.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-pill bg-white px-4 text-sm font-bold text-ink-900 transition duration-300 ease-spring hover:-translate-y-0.5 active:scale-95"
            >
              <YouTubeIcon size={18} className="text-[#FF0000]" />
              YouTube
            </a>
          </div>
        </li>
      </ul>

      {videoReviews.length > 1 && (
        <div className="mt-2 flex justify-end gap-2">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              onClick={() => scrollBy(direction)}
              aria-label={direction === -1 ? 'Previous videos' : 'Next videos'}
              className="grid size-12 place-items-center rounded-full bg-white text-ink-900 shadow-soft ring-1 ring-orange-100 transition duration-300 ease-spring hover:scale-110 hover:bg-flame active:scale-95"
            >
              {direction === -1 ? (
                <ChevronLeft className="size-5" aria-hidden="true" />
              ) : (
                <ChevronRight className="size-5" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
