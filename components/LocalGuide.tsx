import type { LocalGuide as LocalGuideData } from '@/lib/local-guides';

export function buildGuideFaqEntities(guide: LocalGuideData) {
  return guide.faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  }));
}

export default function LocalGuide({ guide }: { guide: LocalGuideData }) {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {guide.sections.map((s) => (
          <div key={s.h2} className="mb-10">
            <h2 className="text-2xl font-bold text-primary sm:text-3xl">{s.h2}</h2>
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="mt-4 text-base leading-relaxed text-gray-700">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="mt-4 space-y-2 text-base leading-relaxed text-gray-700">
                {s.bullets.map((b) => (
                  <li key={b.slice(0, 40)}>· {b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
        {guide.faq.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-primary sm:text-3xl">{guide.faqTitle}</h2>
          {guide.faq.map((f) => (
            <div key={f.q} className="mt-6">
              <h3 className="text-lg font-semibold text-primary">{f.q}</h3>
              <p className="mt-2 text-base leading-relaxed text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
        )}
        <div>
          <h2 className="text-lg font-semibold text-primary">{guide.sourcesTitle ?? 'Quellen'}</h2>
          <ul className="mt-2 space-y-1 text-sm text-gray-500">
            {guide.sources.map((src) => (
              <li key={src}>· {src}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
