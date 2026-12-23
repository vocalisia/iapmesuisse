import { getAlternates } from '@/lib/metadata';
import type { ReactNode } from 'react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const title = 'Prompt Master | IAPME Suisse';
  // Le titre reste tel quel : « Prompt Master » est un nom propre, identique
  // dans les quatre langues. La description, elle, doit suivre la locale,
  // sinon /en, /de et /it servent un extrait français en résultat de recherche.
  // Formulations reprises du chapeau déjà publié sur chaque version.
  const descs: Record<string, string> = {
    fr: 'Jeu interactif pour apprendre à rédiger de meilleurs prompts IA avec contexte, contraintes et format attendu.',
    de: 'Schreiben Sie den bestmöglichen Prompt für jede Herausforderung. Ihr Prompt wird anhand von 5 Kriterien bewertet.',
    en: 'Write the best possible prompt for each challenge. Your prompt is scored on 5 criteria.',
    it: 'Scrivete il miglior prompt possibile per ogni sfida. Il vostro prompt è valutato su 5 criteri.',
  };
  const description = descs[locale] ?? descs.fr;

  return {
    title,
    description,
    alternates: getAlternates(locale, '/jeux-ia/prompt-master'),
    openGraph: {
      title,
      description,
      locale,
      type: 'website',
    },
    robots: { index: true, follow: true },
  };
}

export default function PromptMasterLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
