import { SITE } from './constants';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export const DEFAULT_OG_IMAGE = '/images/branding/og-image.jpg';

export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}

/** "Menu" → "Menu | Desi Chaap Di Hatti"; the home page passes its own full title. */
export function buildTitle(title: string) {
  return title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
}
