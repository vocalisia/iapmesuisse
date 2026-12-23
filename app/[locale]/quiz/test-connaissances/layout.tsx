import { getAlternates } from '@/lib/metadata';
import type { ReactNode } from 'react';

const quizMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Test de connaissances IA | IAPME Suisse",
    description: "Quiz interactif pour tester les connaissances de base sur l’intelligence artificielle et ses usages en entreprise.",
  },
  de: {
    title: "KI-Wissenstest: Testen Sie Ihr Wissen | IAPME Suisse",
    description: "Interaktives Quiz zu den Grundlagen der künstlichen Intelligenz und ihrem Einsatz im Unternehmen.",
  },
  en: {
    title: "AI knowledge test: test yourself | IAPME Suisse",
    description: "Interactive quiz on the basics of artificial intelligence and how companies use it.",
  },
  it: {
    title: "Test di conoscenza sull’IA | IAPME Suisse",
    description: "Quiz interattivo sulle basi dell’intelligenza artificiale e sui suoi usi in azienda.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const { title, description } = quizMeta[locale] ?? quizMeta.fr;

  return {
    title,
    description,
    alternates: getAlternates(locale, '/quiz/test-connaissances'),
    openGraph: {
      title,
      description,
      locale,
      type: 'website',
      images: [
        {
          url: 'https://iapmesuisse.ch/images/iapmesuisse-home-consultation-20260908.png',
          width: 1200,
          height: 630,
          alt: 'IAPME Suisse – IA pour PME suisses',
        },
      ],
    },
    robots: { index: true, follow: true },
  };
}

export default function TestConnaissancesLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
