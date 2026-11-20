import { InstagramIcon } from '@/assets/icons/BrandIcons';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { galleryImages } from '@/data/gallery';
import { SOCIAL } from '@/utils/constants';

export function GallerySection() {
  return (
    <section aria-labelledby="gallery-title" className="bg-cream-50 py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="gallery-title"
            eyebrow="From our kitchen"
            title="Straight off the tandoor"
            description="Real plates, real smoke. Follow along for daily specials and new outlets."
          />
          <Button
            href={SOCIAL.instagramUrl}
            variant="outline"
            className="shrink-0 self-start md:self-auto"
          >
            <InstagramIcon size={18} />@{SOCIAL.instagramHandle}
          </Button>
        </div>

        <div className="mt-12 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {galleryImages.map((image, index) => (
            <Reveal
              key={image.src}
              delay={(index % 3) * 0.06}
              className="mb-3 break-inside-avoid sm:mb-5"
            >
              <figure className="group relative overflow-hidden rounded-2xl bg-ink-900 shadow-warm transition duration-500 ease-spring hover:z-10 hover:shadow-warm-lg sm:rounded-card">
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  className="w-full object-cover transition duration-700 ease-out-soft group-hover:scale-110"
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink-950/80 to-transparent p-4 font-display font-bold text-cream-50 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {image.alt}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
