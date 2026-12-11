import Head from 'next/head';
import {
  SITE_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  absoluteUrl,
} from '../../lib/site';

/**
 * One component for every page's <head> SEO tags, so that titles,
 * canonical URLs and social previews are always consistent.
 */
function Seo({
  title,
  fullTitle: fullTitleOverride,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  jsonLd,
  noindex = false,
  children,
}) {
  const fullTitle =
    fullTitleOverride || (title ? `${title} · ${SITE_NAME}` : SITE_NAME);
  const url = absoluteUrl(path);

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} key="description" />
      <link rel="canonical" href={url} key="canonical" />
      {noindex && <meta name="robots" content="noindex, follow" key="robots" />}

      <meta property="og:title" content={fullTitle} key="og:title" />
      <meta property="og:description" content={description} key="og:description" />
      <meta property="og:url" content={url} key="og:url" />
      <meta property="og:type" content={type} key="og:type" />
      <meta property="og:image" content={image} key="og:image" />
      <meta property="og:image:alt" content={`${SITE_NAME} — ${title || 'personal website'}`} key="og:image:alt" />

      <meta name="twitter:title" content={fullTitle} key="twitter:title" />
      <meta name="twitter:description" content={description} key="twitter:description" />
      <meta name="twitter:image" content={image} key="twitter:image" />

      {jsonLd && (
        <script
          type="application/ld+json"
          key="jsonld"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {children}
    </Head>
  );
}

export default Seo;
