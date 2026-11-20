import { Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Outlet, ScrollRestoration, useNavigation } from 'react-router';
import { LoadingState } from '@/components/common/LoadingState';
import { AnnouncementBar } from './AnnouncementBar';
import { Footer } from './Footer';
import { MobileActionBar } from './MobileActionBar';
import { Navbar } from './Navbar';
import { SocialDock } from './SocialDock';

export function PageLayout() {
  const navigation = useNavigation();
  const isNavigating = navigation.state === 'loading';

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className={`fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-ink-900 transition-transform duration-500 ${
          isNavigating ? 'scale-x-75' : 'scale-x-0'
        }`}
      />
      <a
        href="#main"
        className="sr-only z-[60] rounded-xl border-2 border-ink-900 bg-yellow-400 px-4 py-2 font-bold text-ink-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<LoadingState />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileActionBar />
      <SocialDock />
      <ScrollRestoration />
    </MotionConfig>
  );
}
