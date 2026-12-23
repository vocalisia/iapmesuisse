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
  // Formulations reprises du h1 et du chapeau déjà publiés sur chaque version.
  const titles: Record<string, string> = {
    fr: 'Devine l’IA | IAPME Suisse',
    de: 'Erkenne die KI | IAPME Suisse',
    en: 'Guess the AI | IAPME Suisse',
    it: 'Indovina l’IA | IAPME Suisse',
  };
  const descs: Record<string, string> = {
    fr: 'Jeu interactif pour apprendre à distinguer un texte humain d’un texte généré par intelligence artificielle.',
    de: 'Können Sie einen KI-Text von einem menschlichen Text unterscheiden? 10 Texte warten auf Sie.',
    en: 'Can you tell AI-written text from human-written text? 10 texts await you.',
    it: 'Saprete distinguere un testo scritto dall’IA da uno scritto da un umano? 10 testi vi aspettano.',
  };
  const title = titles[locale] ?? titles.fr;
  const description = descs[locale] ?? descs.fr;

  return {
    title,
    description,
    alternates: getAlternates(locale, '/jeux-ia/devine-ia'),
    openGraph: {
      title,
      description,
      locale,
      type: 'website',
    },
    robots: { index: true, follow: true },
  };
}

export default function DevineIaLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
