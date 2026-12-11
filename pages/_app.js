import Layout from '../components/ui/layout/layout';
import '../styles/globals.css';
import { ThemeProvider } from 'next-themes';
import Head from 'next/head';
import { Analytics } from '@vercel/analytics/react';
import { grotesk, mono } from '../lib/fonts';
import { SITE_NAME, SITE_URL, personJsonLd } from '../lib/site';

// Site-wide structured data: a WebSite plus the Person it is about.
// Page-specific JSON-LD (ProfilePage, ScholarlyArticle, …) is added per page.
const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    personJsonLd(),
  ],
};

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider defaultTheme="system" attribute="class">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content="Andrea Poltronieri" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="en_US" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@andpoltronieri" />
        <meta name="twitter:creator" content="@andpoltronieri" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </Head>
      <div className={`${grotesk.variable} ${mono.variable} contents font-modern`}>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </div>
      <Analytics />
    </ThemeProvider>
  );
}

export default MyApp;
