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
    fr: 'Quel outil IA est fait pour vous ? | IAPME Suisse',
    de: 'Welches KI-Tool passt zu Ihnen? Quiz | IAPME Suisse',
    en: 'Which AI tool is right for you? Quiz | IAPME Suisse',
    it: 'Quale strumento IA fa per voi? Quiz | IAPME Suisse',
  };
  const descs: Record<string, string> = {
    fr: 'Quiz interactif pour identifier l’outil IA le plus adapté à votre profil professionnel et à vos besoins.',
    de: 'Interaktives Quiz: Finden Sie heraus, welches KI-Tool zu Ihrem Beruf und Ihren Bedürfnissen passt.',
    en: 'Interactive quiz to find the AI tool that best suits your job and your needs.',
    it: 'Quiz interattivo per trovare lo strumento IA più adatto al vostro lavoro e alle vostre esigenze.',
  };
  const title = titles[locale] ?? titles.fr;
  const description = descs[locale] ?? descs.fr;

  return {
    title,
    description,
    alternates: getAlternates(locale, '/quiz/quel-outil-ia'),
    openGraph: {
      title,
      description,
      locale,
      type: 'website',
    },
    robots: { index: true, follow: true },
  };
}

export default function QuelOutilIaLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
