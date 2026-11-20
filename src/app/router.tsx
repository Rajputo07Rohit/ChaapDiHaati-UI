import type { ComponentType } from 'react';
import { createBrowserRouter } from 'react-router';
import { LoadingState } from '@/components/common/LoadingState';
import { PageLayout } from '@/components/layout/PageLayout';
import HomePage from '@/pages/HomePage';
import RouteErrorPage from '@/pages/RouteErrorPage';

/** Loads a page module on demand; the router waits for it before navigating. */
const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({
  Component: (await load()).default,
});

export const router = createBrowserRouter([
  {
    path: '/',
    Component: PageLayout,
    // Shown while a lazily loaded page's code downloads on a direct visit or refresh.
    HydrateFallback: () => <LoadingState />,
    ErrorBoundary: RouteErrorPage,
    children: [
      {
        // Pathless layout route so route errors render inside the site chrome.
        ErrorBoundary: RouteErrorPage,
        children: [
          { index: true, Component: HomePage },
          { path: 'menu', lazy: page(() => import('@/pages/MenuPage')) },
          { path: 'our-story', lazy: page(() => import('@/pages/OurStoryPage')) },
          { path: 'locations', lazy: page(() => import('@/pages/LocationsPage')) },
          { path: 'franchise', lazy: page(() => import('@/pages/FranchisePage')) },
          { path: 'contact', lazy: page(() => import('@/pages/ContactPage')) },
          { path: 'privacy-policy', lazy: page(() => import('@/pages/PrivacyPolicyPage')) },
          { path: 'terms', lazy: page(() => import('@/pages/TermsPage')) },
          { path: '*', lazy: page(() => import('@/pages/NotFoundPage')) },
        ],
      },
    ],
  },
]);
