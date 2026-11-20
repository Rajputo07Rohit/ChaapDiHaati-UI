import { House, UtensilsCrossed } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { Seo } from '@/components/seo/Seo';

export default function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you were looking for could not be found."
        path="/404"
      />
      <meta name="robots" content="noindex" />
      <section className="relative isolate overflow-hidden bg-ink-900 bg-dots text-cream-50">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -z-10 size-[36rem] -translate-1/2 rounded-full bg-orange-500/30 blur-[120px]"
        />
        <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
          <p className="font-display text-[7rem] leading-none font-semibold text-yellow-400 sm:text-[10rem]">
            404
          </p>
          <h1 className="mt-4 text-3xl sm:text-4xl">This plate’s gone missing</h1>
          <p className="mt-3 max-w-md text-cream-200/75">
            The page you’re looking for doesn’t exist or has moved. The chaap, however, is right
            where we left it.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/" size="lg">
              <House className="size-4" aria-hidden="true" />
              Back to home
            </Button>
            <Button to="/menu" variant="outline-light" size="lg">
              <UtensilsCrossed className="size-4" aria-hidden="true" />
              See the menu
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
