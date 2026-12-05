import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" type="image/svg+xml" href="/icon.svg" />
        <link
          rel="alternate icon"
          type="image/png"
          sizes="32x32"
          href="/icon-32.png"
        />
        <link rel="apple-touch-icon" sizes="180x180" href="/icon-180.png" />
        <meta name="theme-color" content="#f5efe6" />
        {/* Content stays visible without JavaScript */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.reveal{opacity:1!important;transform:none!important}.marquee__track{animation:none!important}</style>",
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
