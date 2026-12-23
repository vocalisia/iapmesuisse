import { getAlternates } from '@/lib/metadata';
import type { ReactNode } from 'react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // Le corps de la page est traduit dans les quatre langues : le titre et la
  // description doivent suivre, sinon /en, /de et /it concourent en français.
  // Chaînes alignées sur ce que la production sert au 2026-12-22, relevé page
  // par page : une autre session a publié ce correctif avec ses propres
  // formulations, à ne pas écraser.
  const titles: Record<string, string> = {
    fr: 'Test de connaissances IA | IAPME Suisse',
    de: 'KI-Wissenstest: Testen Sie Ihr Wissen | IAPME Suisse',
    en: 'AI knowledge test: test yourself | IAPME Suisse',
    it: 'Test di conoscenza sull’IA | IAPME Suisse',
  };
  const descs: Record<string, string> = {
    fr: 'Quiz interactif pour tester les connaissances de base sur l’intelligence artificielle et ses usages en entreprise.',
    de: 'Interaktives Quiz zu den Grundlagen der künstlichen Intelligenz und ihrem Einsatz im Unternehmen.',
    en: 'Interactive quiz on the basics of artificial intelligence and how companies use it.',
    it: 'Quiz interattivo sulle basi dell’intelligenza artificiale e sui suoi usi in azienda.',
  };
  const title = titles[locale] ?? titles.fr;
  const description = descs[locale] ?? descs.fr;

  return {
    title,
    description,
    alternates: getAlternates(locale, '/quiz/test-connaissances'),
    openGraph: {
      title,
      description,
      locale,
      type: 'website',
    },
    robots: { index: true, follow: true },
  };
}

export default function TestConnaissancesLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
