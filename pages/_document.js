import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/images/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#FFFDFD" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0C0E07" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
