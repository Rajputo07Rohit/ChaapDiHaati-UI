import { RefreshCw } from 'lucide-react';
import { isRouteErrorResponse, useRouteError } from 'react-router';
import { Button } from '@/components/common/Button';
import { Container } from '@/components/common/Container';
import { ErrorState } from '@/components/common/ErrorState';

/** Rendered by the router when a route fails to load (e.g. a stale chunk after a deploy). */
export default function RouteErrorPage() {
  const error = useRouteError();
  if (import.meta.env.DEV) console.error(error);

  const title = isRouteErrorResponse(error)
    ? `${error.status} — ${error.statusText}`
    : 'Something went wrong';

  return (
    <Container className="min-h-[60vh] py-16">
      <ErrorState
        title={title}
        description="This page couldn’t load. A refresh usually fixes it — especially if the site was just updated."
        action={
          <>
            <Button onClick={() => window.location.reload()}>
              <RefreshCw className="size-4" aria-hidden="true" />
              Refresh page
            </Button>
            <Button href="/" variant="outline">
              Go to home
            </Button>
          </>
        }
      />
    </Container>
  );
}
