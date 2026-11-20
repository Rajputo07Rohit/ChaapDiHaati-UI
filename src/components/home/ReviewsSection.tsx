import { ArrowUpRight } from 'lucide-react';
import { GoogleIcon } from '@/assets/icons/BrandIcons';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { StarRating } from '@/components/common/StarRating';
import { testimonials } from '@/data/testimonials';
import { GOOGLE } from '@/utils/constants';
import { VideoReel } from './VideoReel';

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

export function ReviewsSection() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-24 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="reviews-title"
            eyebrow="Guest reviews"
            title={
              <>
                What our customers <span className="text-flame">say</span>
              </>
            }
            description="Real reels, real queues, real reviews — straight from our guests."
          />
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href={GOOGLE.reviewsUrl} variant="dark">
              <GoogleIcon size={18} />
              Read all reviews
            </Button>
            <Button href={GOOGLE.writeReviewUrl} variant="outline">
              Write a review
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        <Reveal className="mt-10">
          <VideoReel />
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((review, index) => (
            <Reveal as="li" key={review.id} delay={index * 0.08}>
              <figure className="card-warm card-warm-hover relative flex h-full flex-col p-6">
                <div className="flex items-center justify-between">
                  <StarRating rating={review.rating} />
                  <GoogleIcon size={18} />
                </div>
                <blockquote className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-700">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  {review.avatar ? (
                    <img
                      src={review.avatar}
                      alt=""
                      width={40}
                      height={40}
                      loading="lazy"
                      className="size-10 rounded-full object-cover"
                    />
                  ) : (
                    <span className="grid size-10 place-items-center rounded-full bg-leaf-600 text-sm font-bold text-white">
                      {initials(review.author)}
                    </span>
                  )}
                  <span>
                    <span className="block text-sm font-bold">{review.author}</span>
                    <span className="block text-xs text-ink-600">Posted on {review.source}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
