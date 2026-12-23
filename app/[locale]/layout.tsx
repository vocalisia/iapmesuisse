import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { Inter } from 'next/font/google';
import { routing } from '@/i18n/routing';
import { getAlternates } from '@/lib/metadata';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactFunnel from '@/components/ContactFunnel';
import NewsletterBanner from '@/components/NewsletterBanner';
import CookieBanner from '@/components/CookieBanner';
import WhatsAppFAB from '@/components/WhatsAppFAB';
import SchemaMarkup from '@/components/SchemaMarkup';
import { notFound } from 'next/navigation';

const inter = Inter({ subsets: ['latin'] });
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || 'G-7HQQDGHRT2';
const FAVICON_VERSION = '20260630-iapme-logo';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata.home' });

  return {
    title: {
      default: t('title'),
      template: '%s | IAPME Suisse',
    },
    description: t('description'),
    metadataBase: new URL('https://iapmesuisse.ch'),
    alternates: getAlternates(locale),
    manifest: `/site.webmanifest?v=${FAVICON_VERSION}`,
    icons: {
      icon: [
        { url: `/favicon.ico?v=${FAVICON_VERSION}`, sizes: 'any' },
        { url: `/favicon-48x48.png?v=${FAVICON_VERSION}`, sizes: '48x48', type: 'image/png' },
        { url: `/icon-192.png?v=${FAVICON_VERSION}`, sizes: '192x192', type: 'image/png' },
        { url: `/icon-512.png?v=${FAVICON_VERSION}`, sizes: '512x512', type: 'image/png' },
        { url: `/favicon.svg?v=${FAVICON_VERSION}`, type: 'image/svg+xml' },
      ],
      shortcut: [
        { url: `/favicon.ico?v=${FAVICON_VERSION}` },
      ],
      apple: [
        { url: `/apple-touch-icon.png?v=${FAVICON_VERSION}`, sizes: '180x180', type: 'image/png' },
      ],
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      locale,
      type: 'website',
      siteName: 'IAPME Suisse',
      images: [
        {
          url: 'https://iapmesuisse.ch/images/iapmesuisse-home-consultation-20260908.png',
          width: 1200,
          height: 630,
          alt: 'IAPME Suisse – IA pour PME suisses',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['https://iapmesuisse.ch/images/iapmesuisse-home-consultation-20260908.png'],
    },
    robots: { index: true, follow: true },
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION && {
      verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION },
    }),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={inter.className}>
      <head>
        {/* Hreflang gérés par Next.js Metadata API via getAlternates() — pas de hardcode ici */}
        {/* Consent Mode v2 + GA4. Do not remove or change without explicit owner approval. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var id='${GA4_ID}';window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;var c=typeof localStorage!=='undefined'?localStorage.getItem('cookie-consent'):null;gtag('consent','default',{analytics_storage:c==='accepted'?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});gtag('js',new Date());gtag('config',id);var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);})();`,
          }}
        />
        <SchemaMarkup locale={locale} />
      </head>
      <body className="min-h-screen flex flex-col bg-white">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <ContactFunnel locale={locale} />
          <Footer />
          <NewsletterBanner />
          <CookieBanner />
          <WhatsAppFAB />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
