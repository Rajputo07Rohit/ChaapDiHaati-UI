import { StrictMode, type ReactNode } from 'react';

/**
 * App-wide providers. Kept intentionally small: the site has no global client
 * state — menu filters live in the URL and form state lives in the form.
 * Add context providers (analytics consent, i18n, etc.) here if needed.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <StrictMode>{children}</StrictMode>;
}
