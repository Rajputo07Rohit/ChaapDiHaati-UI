import { absoluteUrl, buildTitle, DEFAULT_OG_IMAGE, type PageMeta } from '@/utils/seo';
import { SITE } from '@/utils/constants';

/** Per-route metadata. React 19 hoists these tags into <head> automatically. */
export function Seo({ title, description, path, image = DEFAULT_OG_IMAGE }: PageMeta) {
  const fullTitle = buildTitle(title);
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </>
  );
}
