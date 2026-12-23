import { getAlternates } from '@/lib/metadata';
import type { ReactNode } from 'react';

const quizMeta: Record<string, { title: string; description: string }> = {
  fr: {
    title: "Quel outil IA est fait pour vous ? | IAPME Suisse",
    description: "Quiz interactif pour identifier l’outil IA le plus adapté à votre profil professionnel et à vos besoins.",
  },
  de: {
    title: "Welches KI-Tool passt zu Ihnen? Quiz | IAPME Suisse",
    description: "Interaktives Quiz: Finden Sie heraus, welches KI-Tool zu Ihrem Beruf und Ihren Bedürfnissen passt.",
  },
  en: {
    title: "Which AI tool is right for you? Quiz | IAPME Suisse",
    description: "Interactive quiz to find the AI tool that best suits your job and your needs.",
  },
  it: {
    title: "Quale strumento IA fa per voi? Quiz | IAPME Suisse",
    description: "Quiz interattivo per trovare lo strumento IA più adatto al vostro lavoro e alle vostre esigenze.",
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
    alternates: getAlternates(locale, '/quiz/quel-outil-ia'),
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

export default function QuelOutilIaLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
