import Document, { Html, Head, Main, NextScript } from 'next/document';
import { roboto } from '@/config/typography';
import { DEFAULT_LOCALE, LANGUAGE_TAG, isSiteLocale } from '@/shared/constants/site';

class MyDocument extends Document {
  render() {
    const locale = isSiteLocale(this.props.locale) ? this.props.locale : DEFAULT_LOCALE;

    return (
      <Html 
        className={`${roboto.variable} bg-tertiary`}
        lang={ LANGUAGE_TAG[locale] }
      >
        <Head>
          <link rel="icon" href="/favicon.ico" sizes="any" />
          <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <link rel="manifest" href="/site.webmanifest" />
        </Head>
        <body>
          <Main />
          <div id="portal-modal" />
          <div id="portal-vimeo" />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;
